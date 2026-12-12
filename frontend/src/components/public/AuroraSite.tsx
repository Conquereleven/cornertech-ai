import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuroraHome } from './AuroraHome';
import { icons } from './AuroraIcons';
import { editorialPages } from './EditorialPages';
import { publicNavigation } from './PublicRouteManifest';
import { products, stories, searchEntries, type ProductId, type StoryId } from './Portfolio';
import { Catalog, ProductPage, StoryPage } from './PortfolioViews';

function Brand() {
  return <Link aria-label="CornerTech AI home" className="brand" to="/">
    <img alt="CornerTech AI" className="logo-dark" src="/aurora/brand-dark-c8d09dbf88.svg" />
    <img alt="CornerTech AI" className="logo-light" src="/aurora/brand-light-494e1d10fb.svg" />
  </Link>;
}

function Search() {
  const [query, setQuery] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const matches = searchEntries.filter(x => (x.name + ' ' + x.detail).toLowerCase().includes(query.trim().toLowerCase()));
  const location = useLocation();
  useEffect(() => { dialog.current?.close?.(); }, [location.key]);
  return <>
    <button aria-label="Search products and solutions" className="circle-button glass" id="search-open" type="button"
      onClick={() => { setQuery(''); dialog.current?.showModal(); input.current?.focus(); }}>{icons.search}</button>
    <dialog aria-labelledby="search-title" id="search-dialog" ref={dialog}>
      <div className="search-head"><h2 id="search-title">Explore CornerTech AI</h2>
        <button aria-label="Close search" className="close-search" id="search-close" type="button" onClick={() => dialog.current?.close()}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path d="M3 3l12 12M15 3 3 15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg></button>
      </div>
      <input ref={input} aria-label="Search products and solutions" autoComplete="off" className="search-input" id="search-input"
        placeholder="Search products or solutions…" value={query} onChange={e => setQuery(e.target.value)} />
      <div aria-live="polite" className="search-results" id="search-results">
        {matches.map(x => <Link key={x.name} to={x.url} onClick={() => dialog.current?.close()}>
          <strong>{x.name}</strong><small>{x.detail}</small>
        </Link>)}
        {!matches.length && <p>No matches. Try a product or solution name. <button className="reset-filter" onClick={() => {setQuery('');input.current?.focus();}}>Clear search</button></p>}
      </div>
    </dialog>
  </>;
}

function Header() {
  const {pathname} = useLocation();
  const [menu, setMenu] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const [choice, setChoice] = useState<string>();
  useEffect(() => {
    setChoice(document.documentElement.dataset.choice || 'dark');
    const wide = window.matchMedia?.('(min-width:1001px)');
    const reset = () => setMenu(false);
    wide?.addEventListener('change', reset);
    return () => wide?.removeEventListener('change', reset);
  }, []);
  useEffect(() => {
    if (!choice) return;
    const media = window.matchMedia?.('(prefers-color-scheme: light)');
    const sync = () => {
      const root = document.documentElement.dataset;
      root.choice = choice;
      root.theme = choice === 'system' ? (media?.matches ? 'light' : 'dark') : choice;
    };
    sync();
    media?.addEventListener('change', sync);
    return () => media?.removeEventListener('change', sync);
  }, [choice]);
  function select(mode: string) {
    setChoice(mode);
    try { localStorage.setItem('ct-v5-build-theme', mode); } catch { /* Session only. */ }
  }
  return <header className="header" onKeyDown={e => {
    if (e.key === 'Escape' && menu) { setMenu(false); trigger.current?.focus(); }
  }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false); }}>
    <div className="header-inner">
      <Brand />
      <nav aria-label="Main navigation" className={'nav glass' + (menu ? ' open' : '')} id="nav"
        onBlur={e => {
          if (!e.currentTarget.contains(e.relatedTarget) && e.relatedTarget !== trigger.current) setMenu(false);
        }}>
        {publicNavigation.map(n => <Link to={n.href} key={n.href} onClick={() => setMenu(false)}
          aria-current={pathname === n.href || pathname.startsWith(n.href + '/') ? 'page' : undefined}>{n.label}</Link>)}
        <Link className="mobile-contact" to="/contact" onClick={() => setMenu(false)}>Talk to our team</Link>
      </nav>
      <div className="controls">
        <Search />
        <div aria-label="Color theme" className="themes glass" role="group">
          {(['light', 'dark', 'system'] as const).map((mode, i) => {
            const label = ['Light mode', 'Dark mode', 'System theme'][i];
            return <button key={mode} type="button" title={label} aria-label={label} aria-pressed={(choice ?? 'dark') === mode}
              data-theme-choice={mode} onClick={() => select(mode)}>{icons[mode]}</button>;
          })}
        </div>
        <Link className="nav-cta" to="/contact">Talk to our team {icons.arrow}</Link>
        <button aria-controls="nav" aria-expanded={menu} aria-label={menu ? 'Close navigation' : 'Open navigation'}
          className="circle-button glass menu-toggle" id="menu" type="button" ref={trigger}
          onClick={() => setMenu(!menu)} onKeyDown={e => {
            if (menu && e.key === 'Tab' && !e.shiftKey) {
              e.preventDefault();
              document.querySelector<HTMLElement>('#nav a')?.focus();
            }
          }}>{icons.menu}</button>
      </div>
    </div>
  </header>;
}

function Footer() {
  const [solid, setSolid] = useState(false);
  useEffect(() => { setSolid(document.documentElement.dataset.material === 'solid'); }, []);
  function toggle() {
    const material = solid ? 'glass' : 'solid';
    setSolid(!solid);
    document.documentElement.dataset.material = material;
    try { localStorage.setItem('ct-v5-build-material', material); } catch { /* Session only. */ }
  }
  return <footer className="footer"><div className="wrap">
    <div className="footer-inner">
      <Brand /><span>Intelligence, engineered.</span>
      <div className="footer-links">
        <Link to="/contact">Contact</Link><Link to="/customer-stories">Selected work</Link>
        <Link to="/products">Products</Link><Link to="/trust">Trust &amp; Security</Link>
        <button aria-pressed={solid} className="plain-button" id="material" type="button" onClick={toggle}>
          {solid ? 'Restore glass' : 'Reduce transparency'}
        </button>
        <a href="#main">Back to top ↑</a>
      </div>
    </div>
    <p className="review-note">Website 5.0 · Private review candidate. Conceptual brand artwork; case status is stated per project. No inquiry is sent here.</p>
  </div></footer>;
}

function Content({page}: {page: string}) {
  if (page === 'home') return <AuroraHome />;
  if (page === 'products') return <Catalog />;
  if (Object.hasOwn(products, page)) return <ProductPage id={page as ProductId} />;
  const story = page === '3l' ? '3l-dubai' : page;
  if (Object.hasOwn(stories, story)) return <StoryPage id={story as StoryId} />;
  return editorialPages[page];
}

export function AuroraSite({page = 'home'}: {page?: string}) {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}><Content page={page} /></main>
    <Footer />
  </>;
}
