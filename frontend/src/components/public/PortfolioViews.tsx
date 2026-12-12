import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';
import { products, stories, caseCopy, type ProductId, type StoryId } from './Portfolio';

export function Closing() {
  return <section className="closing-band"><div className="wrap">
    <h2>Make the next move count.</h2>
    <Link className="primary-cta" to="/contact">Talk to our team →</Link>
  </div></section>;
}

function Chapter({label, title, children}: {label: string; title: string; children: ReactNode}) {
  return <section className="chapter"><div className="wrap">
    <p className="eyebrow">{label}</p><h2>{title}</h2>{children}
  </div></section>;
}

function Intro({label, stage, title, summary, children}: {
  label: string; stage?: string; title: string; summary: string; children?: ReactNode;
}) {
  return <section className="page-intro">
    <div aria-hidden="true" className="page-lines" />
    <div className="wrap">
      <p className="eyebrow">{label}</p>
      {stage && <span className="stage">{stage}</span>}
      <h1 tabIndex={-1}>{title}</h1>
      <p className="page-lede">{summary}</p>
      {children}
    </div>
  </section>;
}

function Scope({items}: {items: readonly string[]}) {
  return <div className="scope-grid">{items.map((item, i) =>
    <div className="scope-item" key={item}>
      <span className="micro">0{i + 1} /</span><h3>{item}</h3>
    </div>)}</div>;
}

export function ProductCard({id}: {id: ProductId}) {
  const p = products[id];
  return <article className="catalog-item" data-pillar={p.pillar} data-product={id}>
    <div className="case-top"><span className="micro">{p.pillar}</span><span className="stage">{p.stage}</span></div>
    <h3>{p.name}</h3><p>{p.summary}</p>
    <Link className="case-link" to={'/products/' + id} aria-label={'Explore product — ' + p.name}>Explore product →</Link>
  </article>;
}

export function StoryCard({id, product}: {id: StoryId; product?: ProductId}) {
  const story = stories[id];
  const copy = product && caseCopy[product]?.[id] || story;
  return <article className="case-card">
    <div className="case-top"><span className="micro">{story.sector}</span><span className="stage">{copy.stage}</span></div>
    <h3>{story.name}</h3><p>{copy.summary}</p>
    <Link className="case-link" to={'/customer-stories/' + id} aria-label={'Explore use case — ' + story.name}>Explore use case →</Link>
  </article>;
}

export function Catalog() {
  const [search, setSearch] = useState('');
  const [area, setArea] = useState('All');
  const entries = Object.values(products);
  const results = entries.filter(p => (area === 'All' || p.pillar === area)
    && [p.name, p.summary, p.pillar].join(' ').toLowerCase().includes(search.trim().toLowerCase()));
  return <>
    <Intro label="Our products" title="A connected ecosystem." summary="Explore CornerTech AI products by purpose and current stage." />
    <Chapter label="Explore" title="Find your direction.">
      <div className="catalog-controls">
        <label>Search products<input type="search" id="catalog-search" placeholder="Search by name or purpose" value={search} onChange={e => setSearch(e.target.value)} /></label>
        <label>Area<select id="catalog-filter" value={area} onChange={e => setArea(e.target.value)}>
          <option value="All">All areas</option>
          {[...new Set(entries.map(p => p.pillar))].map(a => <option key={a}>{a}</option>)}
        </select></label>
      </div>
      <p className="micro" id="catalog-count" role="status">{results.length} {results.length === 1 ? 'entry' : 'entries'}</p>
      <div className="catalog-grid">{results.map(p => <ProductCard key={p.id} id={p.id}/>)}</div>
      <p hidden={results.length > 0} id="catalog-empty">No products match. Try a different search or area.</p>
    </Chapter>
    <Closing />
  </>;
}

export function ProductPage({id}: {id: ProductId}) {
  const p = products[id];
  const contact = '/contact?intent=' + encodeURIComponent(p.name);
  return <>
    <Intro label={p.pillar} stage={p.stage} title={p.name} summary={p.summary}>
      <div className="actions"><Link className="primary-cta" to={contact}>Discuss this product →</Link></div>
    </Intro>
    <Chapter label="Product direction" title={p.headline}><Scope items={p.scope} /></Chapter>
    {p.cases.length > 0 && <Chapter label="Applied to real work" title="Use cases">
      <div className="case-grid">{p.cases.map(key => <StoryCard key={key} id={key} product={id} />)}</div>
    </Chapter>}
    <Chapter label="Where it stands" title="Clarity before claims.">
      <p className="chapter-lede">{p.maturity}</p>
      <Link className="inline-link" to={contact + '%20design%20partnership'}>Explore a design partnership →</Link>
    </Chapter>
    <Closing />
  </>;
}

export function StoryPage({id}: {id: StoryId}) {
  const s = stories[id];
  return <>
    <Intro label={s.sector} stage={s.stage} title={s.name} summary={s.summary} />
    <Chapter label="Project context" title={s.headline}>
      <p className="chapter-lede">{s.evidence}</p>
      <Scope items={s.scope} />
    </Chapter>
    <Chapter label="Related products" title="Explore the ecosystem.">
      <div className="case-grid">{s.products.map(key => <ProductCard key={key} id={key} />)}</div>
    </Chapter>
    <Chapter label="Evidence boundary" title="Clear scope. Honest progress.">
      <p className="chapter-lede">{s.public_note}</p>
      {s.url
        ? <a className="primary-cta" href={s.url} rel="noopener noreferrer" target="_blank">Visit public storefront ↗</a>
        : <Link className="primary-cta" to="/contact">Discuss this use case →</Link>}
    </Chapter>
    <Closing />
  </>;
}

const intents = ['Engineering project', 'Product design partnership', 'Investment & company',
  'AI Infrastructure', 'Research', 'Security requirements',
  ...Object.values(products).map(p => p.name),
  ...Object.values(products).map(p => p.name + ' design partnership')];

export function Inquiry() {
  const {search} = useLocation();
  const [intent, setIntent] = useState(intents[0]);
  useEffect(() => {
    const requested = new URLSearchParams(search).get('intent');
    setIntent(requested && intents.includes(requested) ? requested : intents[0]);
  }, [search]);
  const email = 'mailto:' + siteConfig.contactEmail + '?subject=' + encodeURIComponent('CornerTech AI — ' + intent);
  return <div className="inquiry-grid">
    <div>
      <label htmlFor="inquiry">I’d like to discuss</label>
      <select id="inquiry" value={intent} onChange={e => setIntent(e.target.value)}>
        {intents.map(i => <option key={i}>{i}</option>)}
      </select>
      <a className="primary-cta" href={email} id="email-link">Prepare email ↗</a>
      <p className="micro">Opens your email app. No inquiry is sent by this website.</p>
    </div>
    <div>
      <h3>A good starting point</h3>
      <p>Tell us the workflow, tools and outcome that matter. Do not include credentials or sensitive records.</p>
      {siteConfig.whatsappUrl && <a className="inline-link" href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>}
    </div>
  </div>;
}
