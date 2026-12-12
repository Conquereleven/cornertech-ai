import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FileText, UserRound, ClipboardCheck, CheckCircle2 } from 'lucide-react';
import { AuroraArt } from './AuroraArt';
import { ConnectPrivacy } from './ConnectPrivacy';
import { Action, Closing, Steps, StoryCard } from './PortfolioViews';
import { Inquiry, contactLink } from './Inquiry';
import { products, introductions } from './Portfolio';

function Lead({page,children}: {page:keyof typeof introductions; children?:ReactNode}) {
  const [label,title,description]=introductions[page];
  return <section className={'scene editorial-lead '+page}><div className="wrap">
    <div className="editorial-copy"><p className="eyebrow">{label}</p>
      <h1 tabIndex={-1}>{title}</h1><p className="lede">{description}</p>{children}
    </div>
    <AuroraArt kind={page}/>
  </div></section>;
}

const solutions = [
  ['commerce','Intelligent Commerce','Help a shopper choose the right product.','Make pack sizes, variants and quantities easy to compare. Carry the selection into the cart and through to the people preparing the order.', 'commerce', 'See Commerce', '/products/commerce'],
  ['operations','Business Operations','Keep the next shift informed.','Let a cashier flag an open item. Give the manager the order and inventory context needed to decide what to do next.', 'cornerops','See CornerOps One','/products/cornerops'],
  ['enterprise','Enterprise AI Solutions','Give reviewers the evidence behind a decision.','Start with an incoming document. Define who may inspect it, what an AI may extract and who must approve the proposed action.', 'institutions','Explore institutional workflows','/solutions/institutions']
] as const;
function Solutions() {
  return <>
    <section className="directory-head"><div className="wrap"><p className="eyebrow">Solutions</p>
      <h1 tabIndex={-1}>{introductions.solutions[1]}</h1>
      <nav aria-label="Solution areas" className="jump-links">{solutions.map(([id,label])=><a key={id} href={'#'+id}>{label} ↓</a>)}</nav>
    </div></section>
    <div className="wrap">{solutions.map(([id,label,title,copy,art,action,to],i)=>
      <section key={id} id={id} className="solution-row">
        <div><p className="eyebrow">0{i+1} / {label}</p><h2 tabIndex={-1}>{title}</h2>
          <p className="lede">{copy}</p><Action quiet to={to}>{action}</Action></div>
        <AuroraArt kind={art}/>
      </section>)}</div>
    <Closing title="Where does your team lose time?" label="Discuss your workflow" intent="Engineering project"/>
  </>;
}

function Technology() {
  const [complete,setComplete]=useState(true);
  return <>
    <Lead page="technology"><div className="actions"><Action to="/products/roketh">Explore ROKETH</Action>
      <Action quiet to={contactLink('AI Infrastructure')}>Discuss architecture</Action></div></Lead>
    <section className="wrap work-strip example">
      <div><p className="eyebrow">Illustrative workflow · Synthetic data</p>
        <h2>Should this request move forward?</h2>
        <p className="lede">Consider a change to a delivery date. Try the same request with and without a source document.</p>
        <div className="step-buttons" role="group" aria-label="Document scenario">
          <button aria-pressed={complete} onClick={()=>setComplete(true)}>Source attached</button>
          <button aria-pressed={!complete} onClick={()=>setComplete(false)}>Source missing</button>
        </div>
      </div>
      <div className="trace" aria-live="polite"><Steps items={[
        ['Request','Move delivery from Tuesday to Thursday.'],
        ['Source check',complete?'The attached note names Thursday. The proposed date matches the source.':'No supporting note is available. The proposed date cannot be verified.'],
        [complete?'Ready for review':'Hold the change',complete?'A dispatcher checks the note and decides whether to accept. The schedule stays unchanged.':'Ask the sender for the original note. The schedule stays unchanged.']
      ]}/></div>
    </section>
    <section className="wrap work-strip"><p className="eyebrow">Engineering direction</p><h2>What the system needs.</h2>
      <Steps items={[
        ['Context','CornerMemory and Enterprise Brain explore how to retrieve a permitted source and retain its origin.'],
        ['Model selection','CornerRouterWay is a design for matching a task to a model within the agreed access rules.'],
        ['Control','Identity and Intelligence Platform work focuses on permissions, human approval and a record of the action.']
      ]}/>
      <p className="availability">These are proposed building blocks. ROKETH is an engineering prototype for testing tasks and reviewing outputs.</p>
    </section>
  </>;
}

function Institutions() {
  const workflow = [
    [FileText,'Document','A coordinator receives a revised policy and marks the clause that changed.'],
    [UserRound,'Owner','The department lead assigns a policy officer to check the impact.'],
    [ClipboardCheck,'Review','The officer compares both versions and attaches the relevant passages.'],
    [CheckCircle2,'Decision','An authorised reviewer signs off or returns the request with a reason.']
  ] as const;
  return <>
    <Lead page="institutions"><div className="actions"><Action to={contactLink('Institutional workflows')}>Discuss an approval process</Action></div></Lead>
    <section className="work-strip wrap"><p className="eyebrow">Illustrative workflow · Synthetic example</p>
      <h2>Review a policy change.</h2>
      <ol className="policy-flow">{workflow.map(([Icon,label,text],i)=><li key={label}>
        <div><Icon aria-hidden="true"/><span>0{i+1}</span></div><h3>{label}</h3><p>{text}</p>
      </li>)}</ol>
      <div className="pair"><Action quiet to="/products/council">Trace approvals in Council OS</Action>
        <Action quiet to="/products/regtech">Explore obligations in RegTech</Action></div>
      <p className="availability">Council OS is in testing. RegTech is a prototype. Your organisation retains decision authority.</p>
    </section>
  </>;
}

function Research() {
  return <>
    <Lead page="research"><div className="actions"><Action to={contactLink('Research')}>Propose a research collaboration</Action></div></Lead>
    <section className="wrap work-strip studies">
      <p className="eyebrow">Research agenda</p><h2>Three open questions.</h2>
      {(['axiora','atlas','frontier-research'] as const).map((id,i)=>{
        const p=products[id];
        return <article key={id}>
          <div><p className="micro">0{i+1} / {p.name}</p><h3>{p.headline}</h3><Action quiet to={'/products/'+id}>Explore {p.short}</Action></div>
          <div><h4>Proposed method</h4><p>{p.steps[1][1]}</p></div>
          <div><h4>Result to examine</h4><p>{p.steps[2][1]}</p></div>
        </article>;
      })}
      <p className="availability">These are proposed studies. No comparative performance results have been published here.</p>
    </section>
  </>;
}

const industries = [
  ['Retail & food commerce','Which pack or cake variant did the shopper choose?','See customer stories','/customer-stories'],
  ['Restaurants','What should the cashier hand over to the next shift?','Explore the Golos Italia pilot','/customer-stories/golos-italia'],
  ['Institutions','Who reviewed the source document and approved the change?','Follow a policy review','/solutions/institutions'],
  ['Trade','Is this lead current and backed by a reliable source?','Read the Atlas research question','/products/atlas'],
  ['Industrial operations','Who decides when an exception stops a process?','Discuss an engineering project',contactLink('Engineering project')]
];
function Industries() {
  return <><Lead page="industries"/><section className="wrap industry-index">
    {industries.map(([sector,question,action,url],i)=><article key={sector}>
      <span className="step-num">0{i+1}</span><h2>{sector}</h2><p>{question}</p><Action quiet to={url}>{action}</Action>
    </article>)}
  </section></>;
}

function Company() {
  return <>
    <Lead page="company"><div className="actions"><Action to="/customer-stories">See our work</Action>
      <Action quiet to={contactLink('Investment & company')}>Talk to the team</Action></div></Lead>
    <section className="wrap work-strip company-story"><div>
      <p className="eyebrow">CornerTech AI DWC-LLC</p><h2>United Arab Emirates</h2></div>
      <div><h3>How we work with you</h3><p className="lede">We start with one task your team can show us. Together we map the decisions, agree what information can be used and choose a small test that would demonstrate value.</p>
        <p className="lede">A storefront can show how a product choice reaches the cart. An institutional pilot can test whether a reviewer can trace a decision to its source.</p>
        <Action quiet to="/solutions">Find a starting point</Action></div>
    </section>
  </>;
}

function Trust() {
  return <>
    <Lead page="trust"><nav className="jump-links" aria-label="CornerTech Connect privacy">
      <Link to="/trust#cornertech-connect-privacy">Privacy notice ↓</Link>
      <Link to="/trust#cornertech-connect-data-deletion">Access or delete data ↓</Link>
    </nav></Lead>
    <section className="wrap work-strip"><h2>Questions to settle before a pilot.</h2>
      <Steps items={[
        ['What can we use?','Identify the smallest set of information needed for the task. Start with synthetic examples where possible.'],
        ['Who can act?','Agree which people may review, approve or stop a change before connecting an operational system.'],
        ['What stays on record?','Define which sources and decisions need to be retained, for how long and who can request access.']
      ]}/>
      <Action quiet to={contactLink('Security requirements')}>Discuss security requirements</Action>
    </section>
    <ConnectPrivacy/>
  </>;
}
export const editorialPages:Record<string,ReactNode> = {
  infrastructure:<Technology/>, institutions:<Institutions/>, research:<Research/>, industries:<Industries/>,
  company:<Company/>, trust:<Trust/>, solutions:<Solutions/>, contact:<Inquiry/>,
  stories:<><Lead page="stories"/><section className="work-strip wrap">
    <h2>Explore the customer journey.</h2>
    <div className="case-grid"><StoryCard id="hungry-guru"/><StoryCard id="3l-dubai"/><StoryCard id="golos-italia"/></div>
  </section><Closing title="How do your customers order?" label="Discuss your storefront" intent="CornerTech Commerce"/></>
};
