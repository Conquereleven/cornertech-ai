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
test('filter changes products with honest labels',async()=>{window.history.replaceState({},'','/products');render(<PublicApp/>);await userEvent.click(screen.getByRole('button',{name:'Frontier Research'}));expect(screen.getByRole('heading',{name:'Axiora AI'})).toBeInTheDocument();expect(screen.queryByRole('heading',{name:'CornerTech Commerce'})).toBeNull();});
test('contact intent survives navigation and selecting a subject sends nothing',async()=>{window.history.replaceState({},'','/products/commerce');const network=vi.spyOn(globalThis,'fetch');render(<PublicApp/>);await userEvent.click(screen.getByRole('link',{name:'Discuss CornerTech Commerce'}));expect(screen.getByRole('combobox',{name:'I’d like to discuss'})).toHaveValue('CornerTech Commerce');expect(screen.getByRole('link',{name:'Email CornerTech AI'}).getAttribute('href')).toContain('CornerTech%20Commerce');await userEvent.selectOptions(screen.getByRole('combobox',{name:'I’d like to discuss'}),'Research');expect(screen.getByRole('link',{name:'Email CornerTech AI'}).getAttribute('href')).toContain('Research');expect(network).not.toHaveBeenCalled();});
test('menu supports Escape and restores trigger focus',async()=>{render(<PublicApp/>);const button=screen.getByRole('button',{name:'Open menu'});await userEvent.click(button);expect(button).toHaveAttribute('aria-expanded','true');fireEvent.keyDown(screen.getByRole('navigation',{name:'Mobile primary'}),{key:'Escape'});expect(button).toHaveAttribute('aria-expanded','false');expect(button).toHaveFocus();});
test('history restores scroll and metadata then removes canonical for unknown',async()=>{render(<PublicApp/>);Object.defineProperty(window,'scrollY',{configurable:true,value:800});fireEvent.scroll(window);await userEvent.click(within(screen.getByRole('navigation',{name:'Primary'})).getByRole('link',{name:'Products'}));window.history.back();await waitFor(()=>expect(window.location.pathname).toBe('/'));await waitFor(()=>expect(window.scrollTo).toHaveBeenLastCalledWith(0,800));act(()=>{window.history.pushState({},'','/unknown');window.dispatchEvent(new PopStateEvent('popstate'));});await waitFor(()=>expect(document.querySelector('main')).toHaveFocus());expect(document.querySelector('link[rel=canonical]')).toBeNull();});

test.each(['contact','company'])('legacy home anchor #%s focuses its destination',async hash=>{window.history.replaceState({},'','/#'+hash);render(<PublicApp/>);await waitFor(()=>expect(document.querySelector('#'+hash+' h2')).toHaveFocus());});
test('unrecognized contact intent does not enter markup or a mail subject',()=>{window.history.replaceState({},'','/contact?intent=%3Cscript%3Eprivate');render(<PublicApp/>);expect(screen.getByRole('combobox',{name:'I’d like to discuss'})).toHaveValue('Engineering project');expect(screen.getByRole('link',{name:'Email CornerTech AI'}).getAttribute('href')).not.toContain('script');});


test.each([
 ['Discuss an engineering project','Engineering project'],
 ['Explore design partnership','Product design partnership'],
 ['Discuss the company','Investment & company']
])('audience path %s preserves its subject without submitting',async(name,intent)=>{
 window.history.replaceState({},'','/');const network=vi.spyOn(globalThis,'fetch');render(<PublicApp/>);
 await userEvent.click(screen.getByRole('link',{name}));
 expect(window.location.pathname).toBe('/contact');
 expect(screen.getByRole('combobox',{name:'I’d like to discuss'})).toHaveValue(intent);
 const link=screen.getByRole('link',{name:'Email CornerTech AI'}).getAttribute('href')!;
 expect(new URL(link).searchParams.get('subject')).toBe('CornerTech AI — '+intent);
 expect(network).not.toHaveBeenCalled();
});

test('social metadata follows client navigation',async()=>{
 render(<PublicApp/>);await userEvent.click(within(screen.getByRole('navigation',{name:'Primary'})).getByRole('link',{name:'Research'}));
 expect(document.querySelector('meta[name="twitter:title"]')).toHaveAttribute('content',document.title);
 expect(document.querySelector('meta[property="og:image"]')).toHaveAttribute('content','https://cornertech.ae/editorial/frontier.webp');
 expect(document.querySelector('meta[name="twitter:image:alt"]')).toHaveAttribute('content',expect.stringContaining('conceptual artwork'));
});
