import { Link } from 'react-router-dom';
import { Closing, ProductCard, StoryCard, Inquiry } from './PortfolioViews';
import { ConnectPrivacy } from './ConnectPrivacy';

export const editorialPages: Record<string, React.ReactNode> = {
  infrastructure: <>
    <section className="page-intro">
      <div aria-hidden="true" className="page-lines" />
      <div className="wrap">
        <p className="eyebrow">Technology</p>
        <h1 tabIndex={-1}>The foundations of useful intelligence.</h1>
        <p className="page-lede">Execution, context and control for intelligent systems.</p>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Architecture direction</p>
        <h2>From a task to a traceable result.</h2>
        <div className="scope-grid">
          <article className="scope-item">
            <p className="eyebrow">Execution</p>
            <h3>ROKETH</h3>
            <span className="stage">Development / prototype</span>
            <p>Explore model-assisted tasks and evaluation.</p>
            <Link className="inline-link" to="/products/roketh">Explore workstream →</Link>
          </article>
          <article className="scope-item">
            <p className="eyebrow">Context</p>
            <h3>CornerMemory · Enterprise Brain</h3>
            <span className="stage">Architecture / planned</span>
            <p>Permission-aware retrieval, context continuity and provenance are workstreams, not an available unified service.</p>
            <Link className="inline-link" to="/contact?intent=AI%20Infrastructure">Explore workstream →</Link>
          </article>
          <article className="scope-item">
            <p className="eyebrow">Routing</p>
            <h3>CornerRouterWay</h3>
            <span className="stage">Architecture workstream</span>
            <p>Explore model selection within capability and policy constraints.</p>
            <Link className="inline-link" to="/contact?intent=AI%20Infrastructure">Explore workstream →</Link>
          </article>
          <article className="scope-item">
            <p className="eyebrow">Control</p>
            <h3>Identity · Intelligence Platform</h3>
            <span className="stage">Planned foundation</span>
            <p>Explore scoped access, human approvals and traceable work.</p>
            <Link className="inline-link" to="/contact?intent=AI%20Infrastructure">Explore workstream →</Link>
          </article>
        </div>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Scope first</p>
        <h2>Start with the constraint.</h2>
        <p className="chapter-lede">Data boundaries, existing tools and evaluation shape the architecture. Each engagement is scoped before implementation.</p>
      </div>
    </section>
    <Closing />
  </>,
  research: <>
    <section className="page-intro">
      <div aria-hidden="true" className="page-lines" />
      <div className="wrap">
        <p className="eyebrow">Frontier Research</p>
        <h1 tabIndex={-1}>Progress begins with a better question.</h1>
        <p className="page-lede">Experimental and frontier intelligence research.</p>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Research lines</p>
        <h2>Build knowledge through evidence.</h2>
        <div className="case-grid">
          <ProductCard id="axiora" />
          <ProductCard id="atlas" />
          <ProductCard id="frontier-research" />
        </div>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Method</p>
        <h2>A question. A method. A result.</h2>
        <p className="chapter-lede">Our research separates experimental evidence from broader hypotheses. No claim of deployed general intelligence.</p>
      </div>
    </section>
    <Closing />
  </>,
  industries: <>
    <section className="page-intro">
      <div aria-hidden="true" className="page-lines" />
      <div className="wrap">
        <p className="eyebrow">Industries</p>
        <h1 tabIndex={-1}>Built around the work.</h1>
        <p className="page-lede">Applications for commerce, hospitality, institutions, trade and industry.</p>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Industry focus</p>
        <h2>Technology built around real work.</h2>
        <div className="scope-grid">
          <article className="scope-item">
            <h3>Commerce &amp; hospitality</h3>
            <p>Storefronts, order and restaurant operations.</p>
            <Link className="inline-link" to="/products/commerce">Explore →</Link>
          </article>
          <article className="scope-item">
            <h3>Institutions &amp; regulated operations</h3>
            <p>Coordinate responsibilities and evidence.</p>
            <Link className="inline-link" to="/solutions/institutions">Explore →</Link>
          </article>
          <article className="scope-item">
            <h3>Trade &amp; distribution</h3>
            <p>Source-led opportunity intelligence.</p>
            <Link className="inline-link" to="/products/atlas">Explore →</Link>
          </article>
          <article className="scope-item">
            <h3>Industrial &amp; field operations</h3>
            <p>Scope exception handling and decision support around real constraints.</p>
            <Link className="inline-link" to="/contact?intent=Engineering%20project">Explore →</Link>
          </article>
        </div>
      </div>
    </section>
    <Closing />
  </>,
  solutions: <>
    <section className="page-intro">
      <div aria-hidden="true" className="page-lines" />
      <div className="wrap">
        <p className="eyebrow">Our solutions</p>
        <h1 tabIndex={-1}>From operations to enterprise intelligence.</h1>
        <p className="page-lede">Three commercial pathways, scoped to the work.</p>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Solution / 01</p>
        <h2>Intelligent Commerce</h2>
        <p className="chapter-lede">Connect storefronts, sales and merchant operations.</p>
        <div className="case-grid">
          <ProductCard id="commerce" />
          <ProductCard id="hyper-pos" />
          <ProductCard id="cornerops" />
        </div>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Solution / 02</p>
        <h2>Business Operations</h2>
        <p className="chapter-lede">Connect workflows, teams and operational intelligence.</p>
        <div className="case-grid">
          <ProductCard id="cornerops" />
          <ProductCard id="council" />
          <ProductCard id="atlas" />
        </div>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Solution / 03</p>
        <h2>Enterprise AI Solutions</h2>
        <p className="chapter-lede">Engineer intelligent systems around complex organizational constraints.</p>
        <div className="case-grid">
          <ProductCard id="roketh" />
          <ProductCard id="regtech" />
          <ProductCard id="council" />
        </div>
      </div>
    </section>
    <Closing />
  </>,
  institutions: <>
    <section className="page-intro">
      <div aria-hidden="true" className="page-lines" />
      <div className="wrap">
        <p className="eyebrow">Institutional Intelligence</p>
        <h1 tabIndex={-1}>Intelligence for institutional work.</h1>
        <p className="page-lede">Coordination, obligations, evidence and human oversight.</p>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Institutional work</p>
        <h2>Make responsibilities traceable.</h2>
        <div className="case-grid">
          <ProductCard id="council" />
          <ProductCard id="regtech" />
          <ProductCard id="atlas" />
        </div>
      </div>
    </section>
    <Closing />
  </>,
  stories: <>
    <section className="page-intro">
      <div aria-hidden="true" className="page-lines" />
      <div className="wrap">
        <p className="eyebrow">Selected work</p>
        <h1 tabIndex={-1}>Real work. Clear boundaries.</h1>
        <p className="page-lede">Selected public commerce projects and identified pilot use cases.</p>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Use cases</p>
        <h2>See the work.</h2>
        <div className="case-grid">
          <StoryCard id="hungry-guru" />
          <StoryCard id="3l-dubai" />
          <StoryCard id="golos-italia" />
        </div>
      </div>
    </section>
    <Closing />
  </>,
  trust: <>
    <section className="page-intro">
      <div aria-hidden="true" className="page-lines" />
      <div className="wrap">
        <p className="eyebrow">Trust &amp; Security</p>
        <h1 tabIndex={-1}>Trust is an engineering responsibility.</h1>
        <p className="page-lede">Human oversight, scoped access and truthful evidence.</p>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Engineering principles</p>
        <h2>Designed with responsibility.</h2>
        <div className="scope-grid">
          <div className="scope-item">
            <span className="micro">01 /</span>
            <h3>Human oversight for consequential actions</h3>
          </div>
          <div className="scope-item">
            <span className="micro">02 /</span>
            <h3>Scoped access and data boundaries</h3>
          </div>
          <div className="scope-item">
            <span className="micro">03 /</span>
            <h3>Truthful capability and maturity statements</h3>
          </div>
          <div className="scope-item">
            <span className="micro">04 /</span>
            <h3>Evidence and engagement-specific security requirements</h3>
          </div>
        </div>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Scope</p>
        <h2>Security is engagement-specific.</h2>
        <p className="chapter-lede">Discuss your security requirements before an engagement. This website does not assert a certification or blanket regulatory compliance.</p>
        <Link className="inline-link" to="/contact?intent=Security%20requirements">Discuss requirements →</Link>
      </div>
    </section>
    <ConnectPrivacy />
    <Closing />
  </>,
  company: <>
    <section className="page-intro">
      <div aria-hidden="true" className="page-lines" />
      <div className="wrap">
        <p className="eyebrow">CornerTech AI</p>
        <h1 tabIndex={-1}>Born in the UAE. Built for the world.</h1>
        <p className="page-lede">We engineer AI-native software and explore the infrastructure behind intelligent systems.</p>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Our work</p>
        <h2>Intelligence, engineered.</h2>
        <p className="chapter-lede">Enterprise applications, institutional intelligence and frontier research. We focus on practical systems, clear scope and people in control.</p>
        <div className="case-grid">
          <StoryCard id="hungry-guru" />
          <StoryCard id="3l-dubai" />
          <StoryCard id="golos-italia" />
        </div>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Work with us</p>
        <h2>A focused conversation.</h2>
        <Link className="primary-cta" to="/contact">Talk to our team →</Link>
      </div>
    </section>
    <Closing />
  </>,
  contact: <>
    <section className="page-intro">
      <div aria-hidden="true" className="page-lines" />
      <div className="wrap">
        <p className="eyebrow">Work with us</p>
        <h1 tabIndex={-1}>Make the next move count.</h1>
        <p className="page-lede">Choose a focused conversation with CornerTech AI.</p>
      </div>
    </section>
    <section className="chapter">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2>What brings you here?</h2>
        <Inquiry />
      </div>
    </section>
  </>,
};
