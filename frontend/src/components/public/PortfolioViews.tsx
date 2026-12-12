import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { products, stories, examples, caseCopy, type ProductId, type StoryId } from './Portfolio';
import { contactLink, relatedSource, type Intent } from './Inquiry';
import { AuroraArt } from './AuroraArt';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';

export function Action({to, children, quiet=false}: {to:string; children:ReactNode; quiet?:boolean}) {
  return <Link className={quiet?'text-action':'primary-cta'} to={to}>{children}<ArrowRight aria-hidden="true"/></Link>;
}

export function Closing({title, label, intent}: {title:string; label:string; intent:Intent}) {
  return <section className="closing-band"><div className="wrap">
    <h2>{title}</h2><Action to={contactLink(intent)}>{label}</Action>
  </div></section>;
}

export function ProductCard({id, wide=false}: {id:ProductId; wide?:boolean}) {
  const p = products[id];
  return <article className={'catalog-item'+(wide?' solo':'')} data-pillar={p.pillar} data-product={id}>
    <div className="card-figure"><AuroraArt kind={id} compact/></div>
    <div className="card-body">
      <div className="case-top"><span className="micro">{p.pillar}</span><span className="stage">{p.stage}</span></div>
      <h3>{p.name}</h3><p>{p.headline}</p>
      {wide && <p>{p.summary}</p>}
      <Link className="case-link" to={'/products/'+id}>Explore {p.short} <ArrowUpRight aria-hidden="true"/></Link>
    </div>
  </article>;
}

export function StoryCard({id, product, wide=false}: {id: StoryId; product?: ProductId; wide?:boolean}) {
  const s = stories[id];
  const copy = product && caseCopy[product]?.[id] || s;
  const role = product==='hyper-pos'?1:product==='cornerops'?2:0;
  return <article className={'case-card'+(wide?' solo':'')}>
    <div className="card-figure"><AuroraArt kind={id} compact/></div>
    <div className="card-body">
      <div className="case-top"><span className="micro">{s.sector}</span><span className="stage">{copy.stage}</span></div>
      <h3>{s.name}</h3><p>{copy.summary}</p>
      {wide && <p>{s.steps[role][1]}</p>}
      <Link className="case-link" state={{product}} to={'/customer-stories/'+id} aria-label={'Explore use case — '+s.name}>Explore use case <ArrowUpRight aria-hidden="true"/></Link>
    </div>
  </article>;
}

const allProducts=Object.values(products);
const categories=[
  {label:'Commerce & operations',ids:['commerce','hyper-pos','cornerops']},
  {label:'Tools in development',ids:['council','roketh','regtech']},
  {label:'Research programmes',ids:['atlas','axiora','frontier-research']}
] as const;

export function Catalog() {
  const [search,setSearch]=useState('');
  const [area,setArea]=useState('All');
  const results=allProducts.filter(p=>(area==='All'||p.pillar===area)
    && [p.name,p.headline,p.summary,p.pillar,p.stage].join(' ').toLowerCase().includes(search.trim().toLowerCase()));
  return <>
    <section className="directory-head"><div className="wrap">
      <p className="eyebrow">Product directory</p><h1 tabIndex={-1}>Find the right tool for the work.</h1>
      <p>Compare private pilots, tools in development and research programmes by the task you need to solve.</p>
      <div className="catalog-controls glass">
        <label><Search aria-hidden="true"/><input type="search" aria-label="Search products" id="catalog-search" placeholder="Search by product or task" value={search} onChange={e=>setSearch(e.target.value)}/></label>
        <label><select aria-label="Area" id="catalog-filter" value={area} onChange={e=>setArea(e.target.value)}>
          <option value="All">All areas</option>
          {[...new Set(allProducts.map(p=>p.pillar))].map(a=><option key={a}>{a}</option>)}
        </select></label>
        <p className="micro" id="catalog-count" role="status">{results.length} {results.length===1?'entry':'entries'}</p>
        {(search||area!=='All')&&<button className="reset-filter" onClick={()=>{setSearch('');setArea('All');document.getElementById('catalog-search')?.focus();}}><X aria-hidden="true"/>Reset</button>}
      </div>
    </div></section>
    <div className="directory wrap">
      {categories.map(({ids,label})=>{
        const matches=ids.filter(id=>results.some(p=>p.id===id));
        return matches.length>0&&<section key={label}><h2>{label}</h2>
          <div className="catalog-grid">{matches.map(id=><ProductCard id={id} key={id} wide={matches.length===1}/>)}</div>
        </section>;
      })}
      <p hidden={results.length>0} id="catalog-empty">No products match. Reset the filters or try a different task.</p>
    </div>
    <Closing title="Have a different workflow in mind?" label="Discuss a project" intent="Engineering project"/>
  </>;
}

function IllustratedSteps({id}: {id:ProductId}) {
  const [active,setActive]=useState(0);
  const steps=products[id].steps;
  return <figure className="product-figure">
    <AuroraArt kind={id} step={active}/>
    <figcaption className="step-deck glass">
      <div className="step-counter"><span className="micro">Illustrative workflow</span><span>0{active+1} / 03</span></div>
      <div role="group" aria-label="Explore the workflow" className="step-buttons">
        {steps.map(([label],i)=><button key={label} aria-pressed={i===active} onClick={()=>setActive(i)}>{label}</button>)}
      </div>
      <p aria-live="polite">{steps[active][1]}</p>
    </figcaption>
  </figure>;
}

export function ProductPage({id}: {id:ProductId}) {
  const p=products[id];
  const example=Object.hasOwn(examples,id)?examples[id as keyof typeof examples]:null;
  const research=p.stage==='Research';
  const collaboration:Intent=research?`${p.name} collaboration`:`${p.name} design partnership`;
  return <>
    <section className={'product-intro scene'+(research?' science':'')}><div className="wrap product-layout">
      <div className="product-lead">
        <p className="eyebrow"><Link to="/products">Products</Link> / {p.pillar}</p>
        <h1 tabIndex={-1}>{p.name}</h1>
        <p className="product-promise">{p.headline}</p>
        <p className="lede">{p.summary}</p>
        <div className="actions">
          <Action to={contactLink(research?collaboration:p.name)}>{research?'Discuss research':'Discuss this product'}</Action>
          {p.cases.length>0&&<Link className="text-action" to="#applications">See {p.cases.length===1?'the pilot':'use cases'} ↓</Link>}
        </div>
        <p className="availability">{p.maturity}</p>
      </div>
      <IllustratedSteps id={id} key={id}/>
    </div></section>
    {p.cases.length>0?<section id="applications" className="work-strip wrap">
      <div className="strip-heading"><div><p className="eyebrow">Customer stories</p>
        <h2>{id==='commerce'?'How people order.':id==='hyper-pos'?'At the restaurant counter.':'Inside the manager’s shift.'}</h2></div>
        <Action to="/customer-stories" quiet>All customer stories</Action>
      </div>
      <div className="case-grid">{p.cases.map(key=><StoryCard key={key} id={key} product={id} wide={p.cases.length===1}/>)}</div>
    </section>:example&&<section className="work-strip wrap">
      <div className="strip-heading"><div><p className="eyebrow">{research?'Proposed study':'Illustrative scenario'}</p>
          <h2>{example[0]}</h2></div>
        <Action to={research?'/research':id==='roketh'?'/ai-infrastructure':'/solutions/institutions'} quiet>{research?'Research methods':id==='roketh'?'Technology':'Institutional work'}</Action></div>
      <Steps items={example[1]}/>
    </section>}
    <Closing title={research?'Have a study to propose?':'What would this look like for your team?'} label={research?'Propose a study':'Explore a design partnership'} intent={collaboration}/>
  </>;
}

export function Steps({items}: {items:readonly (readonly [string,string])[]}) {
  return <ol className="story-steps">{items.map(([label,copy],i)=><li key={label}>
    <span className="step-num">0{i+1}</span><h3>{label}</h3><p>{copy}</p>
  </li>)}</ol>;
}

export function StoryPage({id}: {id:StoryId}) {
  const s=stories[id];
  const origin=relatedSource(id,useLocation().state?.product);
  const contact=contactLink(s.name,origin);
  return <>
    <section className={'story-hero scene '+id}>
      <div className="wrap story-layout">
        <div className="story-lead">
          <p className="eyebrow"><Link to="/customer-stories">Customer stories</Link> / {s.sector}</p>
          <h1 tabIndex={-1}>{s.name}</h1>
          <p className="product-promise">{s.headline}</p>
          <p className="lede">{s.summary}</p>
          <div className="actions">
            {s.url&&<a className="primary-cta" href={s.url} rel="noopener noreferrer" target="_blank">Visit public storefront ↗</a>}
            <Action to={contact} quiet={!!s.url}>Discuss this use case</Action>
          </div>
        </div>
        <figure><AuroraArt kind={id}/><figcaption className="micro">Concept illustration · {s.stage}</figcaption></figure>
      </div>
    </section>
    <section className="story-body wrap">
      <div className="story-caption"><p className="eyebrow">Illustrative workflow</p>
        <h2>{id==='golos-italia'?'Three roles in the pilot.':id==='3l-dubai'?'From bakery to basket.':'From pack to cart.'}</h2>
        <p>{s.evidence}</p>
      </div>
      <Steps items={s.steps}/>
    </section>
    <section className="wrap work-strip">
      <div className="strip-heading"><h2>{s.products.length===1?'Explore the related product.':'Explore each product.'}</h2>
        <Action to={contact} quiet>Discuss {s.name}</Action></div>
      <div className="case-grid">{s.products.map(key=><ProductCard key={key} id={key} wide={s.products.length===1}/>)}</div>
    </section>
  </>;
}
