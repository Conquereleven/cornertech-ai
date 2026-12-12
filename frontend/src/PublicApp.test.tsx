import {render,screen,within,waitFor,fireEvent,act} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {beforeEach,afterEach,test,expect,vi} from 'vitest';
import PublicApp from './PublicApp';
import {publicRoutes} from './components/public/PublicRouteManifest';
beforeEach(()=>{vi.spyOn(window,'scrollTo').mockImplementation(()=>{});});
afterEach(()=>{vi.restoreAllMocks();window.history.replaceState({},'','/');});
test.each(publicRoutes)('public direct route $path has single-source title and no API calls',async r=>{
 window.history.replaceState({},'',r.path);const network=vi.spyOn(globalThis,'fetch');render(<PublicApp/>);
 const h=screen.getByRole('heading',{level:1});expect(h).toHaveTextContent(r.copy.h1);await waitFor(()=>expect(h).toHaveFocus());
 expect(document.title).toBe(r.copy.title);expect(document.querySelector('link[rel=canonical]')).toHaveAttribute('href','https://cornertech.ae'+r.path);
 expect(network).not.toHaveBeenCalled();expect(screen.queryByRole('link',{name:'Sign in'})).toBeNull();
});
test.each(['/login','/overview','/app/sales','/orders','/settings','/unknown'])('private/unknown %s stays unavailable',p=>{
 window.history.replaceState({},'',p);const network=vi.spyOn(globalThis,'fetch');render(<PublicApp/>);expect(screen.getByRole('heading',{name:'Page unavailable'})).toBeInTheDocument();expect(document.querySelector('link[rel=canonical]')).toBeNull();expect(document.querySelector('meta[name=robots]')).toHaveAttribute('content','noindex, nofollow');expect(network).not.toHaveBeenCalled();
});
test('filter changes products with honest labels',async()=>{window.history.replaceState({},'','/products');render(<PublicApp/>);await userEvent.selectOptions(screen.getByRole('combobox',{name:'Area'}),'Frontier Research');expect(screen.getByRole('heading',{name:'Axiora AI'})).toBeInTheDocument();expect(screen.queryByRole('heading',{name:'CornerTech Commerce'})).toBeNull();});
test('contact intent survives navigation and selecting a subject sends nothing',async()=>{window.history.replaceState({},'','/products/commerce');const network=vi.spyOn(globalThis,'fetch');render(<PublicApp/>);await userEvent.click(screen.getByRole('link',{name:/Discuss this product/}));expect(screen.getByRole('combobox',{name:'I’d like to discuss'})).toHaveValue('CornerTech Commerce');expect(screen.getByRole('link',{name:/Prepare email/}).getAttribute('href')).toContain('CornerTech%20Commerce');await userEvent.selectOptions(screen.getByRole('combobox',{name:'I’d like to discuss'}),'Research');expect(screen.getByRole('link',{name:/Prepare email/}).getAttribute('href')).toContain('Research');expect(network).not.toHaveBeenCalled();});
test('menu supports Escape and restores trigger focus',async()=>{render(<PublicApp/>);const button=screen.getByRole('button',{name:'Open navigation'});await userEvent.click(button);expect(button).toHaveAttribute('aria-expanded','true');fireEvent.keyDown(screen.getByRole('navigation',{name:'Main navigation'}),{key:'Escape'});expect(button).toHaveAttribute('aria-expanded','false');expect(button).toHaveFocus();});
test('history restores scroll and metadata then removes canonical for unknown',async()=>{render(<PublicApp/>);Object.defineProperty(window,'scrollY',{configurable:true,value:800});fireEvent.scroll(window);await userEvent.click(within(screen.getByRole('navigation',{name:'Main navigation'})).getByRole('link',{name:'Products'}));window.history.back();await waitFor(()=>expect(window.location.pathname).toBe('/'));await waitFor(()=>expect(window.scrollTo).toHaveBeenLastCalledWith({top:800,behavior:'instant'}));act(()=>{window.history.pushState({},'','/unknown');window.dispatchEvent(new PopStateEvent('popstate'));});await waitFor(()=>expect(document.querySelector('main')).toHaveFocus());expect(document.querySelector('link[rel=canonical]')).toBeNull();});

test.each(['contact','company'])('legacy home anchor #%s focuses its destination',async hash=>{window.history.replaceState({},'','/#'+hash);render(<PublicApp/>);await waitFor(()=>expect(document.querySelector('#'+hash+' h2')).toHaveFocus());});
test('unrecognized contact intent does not enter markup or a mail subject',()=>{window.history.replaceState({},'','/contact?intent=%3Cscript%3Eprivate');render(<PublicApp/>);expect(screen.getByRole('combobox',{name:'I’d like to discuss'})).toHaveValue('Engineering project');expect(screen.getByRole('link',{name:/Prepare email/}).getAttribute('href')).not.toContain('script');});


test.each([
 [/Discuss a project/,'Engineering project'],
 [/Discuss a design partnership/,'Product design partnership'],
 [/Discuss investment/,'Investment & company']
])('audience path %s preserves its subject without submitting',async(name,intent)=>{
 window.history.replaceState({},'','/');const network=vi.spyOn(globalThis,'fetch');render(<PublicApp/>);
 await userEvent.click(screen.getByRole('link',{name}));
 expect(window.location.pathname).toBe('/contact');
 expect(screen.getByRole('combobox',{name:'I’d like to discuss'})).toHaveValue(intent);
 const link=screen.getByRole('link',{name:/Prepare email/}).getAttribute('href')!;
 expect(new URL(link).searchParams.get('subject')).toBe('CornerTech AI — '+intent);
 expect(network).not.toHaveBeenCalled();
});

test('social metadata follows client navigation',async()=>{
 render(<PublicApp/>);await userEvent.click(within(screen.getByRole('navigation',{name:'Main navigation'})).getByRole('link',{name:'Research'}));
 expect(document.querySelector('meta[name="twitter:title"]')).toHaveAttribute('content',document.title);
 expect(document.querySelector('meta[property="og:image"]')).toHaveAttribute('content','https://cornertech.ae/aurora/aurora-landscape-54b88c8a02.webp');
 expect(document.querySelector('meta[name="twitter:image:alt"]')).toHaveAttribute('content',expect.stringContaining('conceptual artwork'));
});

test.each([
  ['commerce', ['Hungry Guru','3L Dubai','Golos Italia']],
  ['hyper-pos', ['Golos Italia']],
  ['cornerops', ['Golos Italia']],
] as const)('case mapping for %s keeps pilot scope explicit', async (product, names) => {
  window.history.replaceState({}, '', '/products/' + product);
  const {container} = render(<PublicApp />);
  expect([...container.querySelectorAll('.case-card h3')].map(n => n.textContent)).toEqual(names);
  expect(container.querySelector('.case-card:last-child .stage')).toHaveTextContent(
    product === 'commerce' ? 'Hosted private beta' : /pilot · qualification/);
  await userEvent.click(screen.getByRole('link', {name: /Explore use case — Golos Italia/}));
  expect([...container.querySelectorAll('main [data-product]')].map(n => n.getAttribute('data-product')))
    .toEqual(['commerce', 'hyper-pos', 'cornerops']);
  expect(screen.getByText(/hosted private storefront beta/)).toHaveTextContent(/synthetic data/);
  expect(container.querySelector('main a[href^="http"]')).toBeNull();
});

test.each([
  ['commerce', '3L Dubai', 'CornerTech Commerce'],
  ['commerce', 'Golos Italia', 'CornerTech Commerce'],
  ['hyper-pos', 'Golos Italia', 'Hyper POS'],
  ['cornerops', 'Golos Italia', 'CornerOps One'],
])('contact preserves %s and %s until the visitor changes topic', async (id, story, product) => {
  window.history.replaceState({}, '', '/products/' + id);
  render(<PublicApp/>);
  await userEvent.click(screen.getByRole('link', {name: 'Explore use case — ' + story}));
  await userEvent.click(screen.getByRole('link', {name: /Discuss this use case/}));
  const select = screen.getByRole('combobox', {name: 'I’d like to discuss'});
  const link = screen.getByRole('link', {name: /Prepare email/});
  const subject = 'CornerTech AI — ' + story + ' · ' + product;
  expect(select).toHaveValue(story);
  expect(screen.getByText(subject)).toBeVisible();
  expect(link).toHaveAttribute('href', 'mailto:joel@cornertech.ae?subject=' + encodeURIComponent(subject));
  await userEvent.selectOptions(select, 'Research');
  expect(link).toHaveAttribute('href', 'mailto:joel@cornertech.ae?subject=' + encodeURIComponent('CornerTech AI — Research'));
});

test.each(['hyper-pos', 'commerce%0Abcc%3Atest', '__proto__'])('3L ignores unrelated or invalid source %s', source => {
  window.history.replaceState({}, '', '/contact?intent=3L%20Dubai&from=' + source);
  render(<PublicApp/>);
  expect(screen.getByText('CornerTech AI — 3L Dubai')).toBeVisible();
});

test('solution choices reveal one panel and restore keyboard focus', async () => {
  render(<PublicApp/>);
  const tabs = screen.getAllByRole('tab');
  await userEvent.click(tabs[0]);
  await userEvent.keyboard('{ArrowRight}{Tab}');
  expect(screen.getByRole('tabpanel')).toHaveFocus();
  await userEvent.keyboard('{Escape}');
  expect(screen.queryByRole('tabpanel')).toBeNull();
  expect(tabs[1]).toHaveFocus();
  expect(screen.queryByRole('tab', {selected: true})).toBeNull();
});

test.each(['commerce', 'hyper-pos', 'cornerops'])('direct %s case link focuses the section after hydration', async id => {
  window.history.replaceState({}, '', '/products/' + id + '#applications');
  render(<PublicApp/>);
  await waitFor(() => expect(document.querySelector('#applications h2')).toHaveFocus());
});

test.each([
  ['/company', 'Talk to the team', 'Engineering project'],
  ['/company', 'Discuss investment', 'Investment & company'],
  ['/company', 'Discuss a technology partnership', 'Technology partnership'],
  ['/solutions/institutions', 'Discuss a pilot', 'Pilot proposal'],
  ['/products/atlas', 'Discuss a research collaboration', 'Atlas Agent collaboration'],
  ['/products/axiora', 'Discuss a research collaboration', 'Axiora AI collaboration'],
  ['/products/frontier-research', 'Discuss a research collaboration', 'Frontier Research collaboration'],
])('inquiry from %s via %s keeps all channels consistent', async (path, name, intent) => {
  window.history.replaceState({}, '', path);
  const network = vi.spyOn(globalThis, 'fetch');
  render(<PublicApp/>);
  await userEvent.click(screen.getByRole('link', {name}));
  const encoded = encodeURIComponent('CornerTech AI — ' + intent);
  for (const label of [/Prepare email/, /joel@cornertech.ae/]) {
    expect(screen.getByRole('link', {name: label})).toHaveAttribute('href', 'mailto:joel@cornertech.ae?subject=' + encoded);
  }
  expect(screen.getByRole('link', {name: /WhatsApp/})).toHaveAttribute('href', 'https://wa.me/971555633651?text=' + encoded);
  expect(network).not.toHaveBeenCalled();
});

test.each(['intent=Research&intent=Golos%20Italia', 'intent=Research%0Abcc%3Aother', 'intent=%EE%ZZ'])('malformed inquiry never reaches alternate links %s', query => {
  window.history.replaceState({}, '', '/contact?' + query);
  render(<PublicApp/>);
  expect(screen.getByRole('link', {name:/WhatsApp/})).toHaveAttribute('href', 'https://wa.me/971555633651?text=' + encodeURIComponent('CornerTech AI — Engineering project'));
});

test('the synthetic rehearsal changes the suggested decision without creating an order', async () => {
  window.history.replaceState({}, '', '/customer-stories/golos-italia');
  const network = vi.spyOn(globalThis, 'fetch');
  render(<PublicApp/>);
  expect(screen.getByText('DEMO-01 · Synthetic order')).toBeVisible();
  expect(screen.getByText('Hold the substitution')).toBeVisible();
  await userEvent.click(screen.getByRole('button', {name:'More prepared'}));
  expect(screen.getByText('Confirm the revised side')).toBeVisible();
  expect(network).not.toHaveBeenCalled();
});

test('opening DEMO-01 preserves the cashier inquiry context', async () => {
  window.history.replaceState({}, '', '/products/hyper-pos');
  render(<PublicApp/>);
  await userEvent.click(screen.getByRole('link', {name: /Explore use case — Golos Italia/}));
  await userEvent.click(screen.getByRole('link', {name: /Follow DEMO-01/}));
  expect(document.querySelector('#demo-order')).toHaveFocus();
  await userEvent.click(screen.getByRole('link', {name: /Discuss this use case/}));
  expect(screen.getByText('CornerTech AI — Golos Italia · Hyper POS')).toBeVisible();
});
