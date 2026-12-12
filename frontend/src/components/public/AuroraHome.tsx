import { useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { contactLink } from './Inquiry';
import { StoryCard } from './PortfolioViews';

export function AuroraHome() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  function tab(index: number) {
    return {
      tabIndex: active === index ? 0 : -1,
      'aria-selected': expanded && active === index,
      onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
        const next: Record<string, number> = {
          ArrowRight: (index + 1) % 3, ArrowDown: (index + 1) % 3,
          ArrowLeft: (index + 2) % 3, ArrowUp: (index + 2) % 3, Home: 0, End: 2,
        };
        if (!Object.hasOwn(next, e.key)) return;
        e.preventDefault();
        setActive(next[e.key]);
        setExpanded(true);
        document.getElementById('sol-' + next[e.key])?.focus();
      },
      onClick() {
        setActive(index);
        setExpanded(true);
      }
    };
  }
  function closeDetail() {
    setExpanded(false);
    document.getElementById('sol-' + active)?.focus();
  }
  return <>
    <section aria-labelledby="h1" className="hero">
      <div aria-hidden="true" className="hero-bg">
        <img alt="" fetchPriority="high" height="941" src="/aurora/aurora-landscape-54b88c8a02.webp" width="1672" />
      </div>
      <div aria-hidden="true" className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">Intelligence, engineered.</p>
        <h1 id="h1" tabIndex={-1}>Make intelligence <br />work for <em>your business.</em></h1>
        <p>AI-native software that helps organizations sell, operate<br className="desktop-break" /> and make better decisions with confidence.</p>
        <div className="actions">
          <a className="primary-cta" href="#solutions">Explore our solutions <svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
              <path d="M6 16h19m-7-7 7 7-7 7" />
            </svg></a>
          <a className="secondary-cta" href="/products"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 32 32">
              <circle cx="16" cy="16" r="13" />
              <path d="M16 9v13m-6-6 6 6 6-6" />
            </svg> Explore our products</a>
        </div>
      </div>
      <div className="wave">
        <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1440 132" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="aurora-wave" x1="0" x2="1" y1="0" y2="0">
              <stop stopColor="#69e9f6" />
              <stop offset=".47" stopColor="#b4f5f7" />
              <stop offset=".76" stopColor="#b5a1ff" />
              <stop offset="1" stopColor="#b5a1ff" />
            </linearGradient>
            <linearGradient id="wave-fill" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#102b46" stopOpacity=".50" />
              <stop offset="1" stopColor="#0b1928" />
            </linearGradient>
            <linearGradient id="wave-fill-light" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#ebf3fc" stopOpacity=".52" />
              <stop offset="1" stopColor="#edf5fc" />
            </linearGradient>
            <filter id="soft">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>
          <path className="wave-surface" d="M0 80 C160 143 307 108 479 56 S753 11 913 57 S1205 151 1440 78 V132 H0Z" fill="url(#wave-fill)" />
          <path d="M0 80 C160 143 307 108 479 56 S753 11 913 57 S1205 151 1440 78" fill="none" filter="url(#soft)" opacity=".6" stroke="url(#aurora-wave)" strokeWidth="9" />
          <path d="M0 80 C160 143 307 108 479 56 S753 11 913 57 S1205 151 1440 78" fill="none" opacity=".94" stroke="url(#aurora-wave)" strokeWidth="2" />
        </svg>
      </div>
      <span className="hero-note">Conceptual brand artwork · Not a CornerTech facility</span>
    </section>
    <section aria-label="Our solutions" className="solutions" id="solutions">
      <div className="wrap solutions-grid">
        <div className="solutions-head">
          <p className="eyebrow">Our solutions</p>
          <h2 tabIndex={-1}>From operations to enterprise intelligence.</h2>
        </div>
        <div aria-label="Explore our solutions" className="solution-tabs" role="tablist">
          <button aria-controls="detail-0" className="solution-card glass" id="sol-0" role="tab" type="button" {...tab(0)}><span className="sol-icon i0"><svg aria-hidden="true" viewBox="0 0 64 52">
                <defs>
                  <linearGradient id="op0" x1="0" x2="1" y1="1" y2="0">
                    <stop stopColor="#64b8d2" stopOpacity=".30" />
                    <stop offset="1" stopColor="#d8ffff" stopOpacity=".82" />
                  </linearGradient>
                </defs>
                <g stroke="#b4f5f7" strokeLinejoin="round" strokeWidth="1"><path d="M7 13 24 7 24 39 7 46Z" fill="url(#op0)" /><path d="M22 8 40 2 40 32 22 39Z" fill="url(#op0)" /><path d="m38 11 20 8-19 12-14-8Z" fill="url(#op0)" /><path d="m25 23 14 8v10l-14-8Z" fill="#8bdbe4" fillOpacity=".42" /><path d="m39 31 19-12v10L39 41Z" fill="#86cfea" fillOpacity=".29" /></g>
              </svg></span><span className="sol-copy"><strong>Intelligent Commerce</strong><span>Connect storefronts, sales and merchant operations.</span></span><span className="round-arrow"><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
                <path d="M6 16h19m-7-7 7 7-7 7" />
              </svg></span></button>
          <button aria-controls="detail-1" className="solution-card glass" id="sol-1" role="tab" type="button" {...tab(1)}><span className="sol-icon i1"><svg aria-hidden="true" viewBox="0 0 64 52">
                <defs>
                  <linearGradient id="op1" x1="0" x2="1" y1="0" y2="1">
                    <stop stopColor="#d8ffff" stopOpacity=".85" />
                    <stop offset="1" stopColor="#b5a1ff" stopOpacity=".56" />
                  </linearGradient>
                </defs>
                <g stroke="#d4caff" strokeLinejoin="round" strokeWidth=".9"><path d="m5 36 27-10 27 10-27 13Z" fill="#aa86ff" fillOpacity=".57" /><path d="m5 23 27-11 27 11-27 13Z" fill="url(#op1)" /><path d="m5 10 27-8 27 8-27 13Z" fill="url(#op1)" /></g>
              </svg></span><span className="sol-copy"><strong>Business Operations</strong><span>Connect workflows, teams and operational intelligence.</span></span><span className="round-arrow"><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
                <path d="M6 16h19m-7-7 7 7-7 7" />
              </svg></span></button>
          <button aria-controls="detail-2" className="solution-card glass" id="sol-2" role="tab" type="button" {...tab(2)}><span className="sol-icon i2"><svg aria-hidden="true" viewBox="0 0 64 52">
                <defs>
                  <radialGradient cx=".25" cy=".18" id="op2" r=".85"><stop stopColor="#d8ffff" /><stop offset=".22" stopColor="#70c9ed" stopOpacity=".74" /><stop offset=".64" stopColor="#3159a7" stopOpacity=".46" /><stop offset="1" stopColor="#b5a1ff" stopOpacity=".72" /></radialGradient>
                </defs>
                <circle cx="32" cy="26" fill="url(#op2)" r="23" stroke="#a9c8ff" />
                <g fill="none" stroke="#d8e7ff" strokeOpacity=".66" strokeWidth=".7"><ellipse cx="32" cy="26" rx="11" ry="23" /><ellipse cx="32" cy="26" rx="20" ry="10" /><path d="M9 26h46M32 3v46" /></g>
                <path d="M16 13q6-8 16-8" fill="none" stroke="#e7ffff" strokeLinecap="round" strokeWidth="1.7" />
              </svg></span><span className="sol-copy"><strong>Enterprise AI Solutions</strong><span>Intelligent systems for complex organizations.</span></span><span className="round-arrow"><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
                <path d="M6 16h19m-7-7 7 7-7 7" />
              </svg></span></button>
        </div>
      </div>
      <div className="wrap solution-answer" onKeyDown={e=>{if(e.key==='Escape')closeDetail();}}>
        {[
          ['Keep the sale connected to the operation.', 'Follow a shopper’s choice from the storefront to the cart and the team preparing the order.', '/products/commerce', 'Explore Commerce'],
          ['Give the next shift a clear starting point.', 'Check an order change at the till or review a stock issue with the shift manager.', '/products/cornerops', 'Explore CornerOps One'],
          ['Keep a person in charge of the decision.', 'Follow a document from the first request to a reviewer, with the evidence attached.', '/solutions/institutions', 'Explore institutional workflows'],
        ].map(([title,copy,path,label],i)=>
          <article key={path} aria-labelledby={'sol-'+i} id={'detail-'+i} role="tabpanel" tabIndex={0} hidden={!expanded||active!==i}>
            <div><h3>{title}</h3><p>{copy}</p></div>
            <div className="answer-links">
              {i===1&&<Link className="text-action" to="/products/hyper-pos">Explore Hyper POS →</Link>}
              <Link className="text-action" to={path}>{label} →</Link>
            </div>
            <button type="button" onClick={closeDetail}>Back to choices ↑</button>
          </article>)}
      </div>
    </section>
    <section aria-label="Company and public work" className="proof">
      <div className="wrap proof-inner">
        <div className="proof-item">
          <strong>UAE</strong>
          <small>Our origin</small>
        </div>
        <div className="proof-item">
          <strong>AI-native</strong>
          <small>Engineering focus</small>
        </div>
        <div className="proof-item">
          <strong>Global</strong>
          <small>Long-term vision</small>
        </div>
        <Link className="proof-link" to="/customer-stories"><span>Selected work</span><strong>Explore our cases</strong><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
            <path d="M6 16h19m-7-7 7 7-7 7" />
          </svg></Link>
      </div>
    </section>
    <section aria-labelledby="products-title" className="products" id="products">
      <div aria-hidden="true" className="products-art">
        <img alt="" height="603" loading="lazy" src="/aurora/aurora-landscape-d7f9d0f260.webp" width="619" />
      </div>
      <div className="wrap products-inner">
        <div className="products-content">
          <div className="products-heading">
            <div>
              <p className="eyebrow">Our products</p>
              <h2 id="products-title" tabIndex={-1}>A connected ecosystem for real-world impact.</h2>
            </div>
            <p>AI-native product directions for commerce, operations and intelligent systems. Explore the work and its current scope.</p>
          </div>
          <div className="product-list">
            <Link className="product-tile glass" to="/products/commerce"><span className="product-icon p0"><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
                  <path d="M4 8h3l2 13h13l3-10H8" />
                  <circle cx="12" cy="25" r="1.8" />
                  <circle cx="21" cy="25" r="1.8" />
                  <path d="M15 4v9m-4-4h8" />
                </svg></span><span>Commerce</span></Link>
            <Link className="product-tile glass" to="/products/hyper-pos"><span className="product-icon p1"><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
                  <rect height="20" rx="3" width="18" x="7" y="3" />
                  <path d="M11 8h10M11 12h10M11 17h3m4 0h3M12 23v5h8" />
                </svg></span><span>Hyper POS</span></Link>
            <Link className="product-tile glass" to="/products/cornerops"><span className="product-icon p2"><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
                  <path d="m16 3 12 7v13l-12 7-12-7V10Z M4 10l12 7 12-7M16 17v13" />
                </svg></span><span>CornerOps One</span></Link>
            <Link className="product-tile glass" to="/products/roketh"><span className="product-icon p3"><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
                  <path d="M16 3 5 7v9c0 6 5 10 11 13 6-3 11-7 11-13V7Z" />
                  <path d="m11 16 3 3 7-7" />
                </svg></span><span>ROKETH</span></Link>
            <Link className="product-tile glass" to="/products/regtech"><span className="product-icon p4"><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
                  <path d="M16 4v23M5 9h22M8 9l-5 10h10L8 9Zm16 0-5 10h10l-5-10ZM9 28h14" />
                </svg></span><span>RegTech</span></Link>
            <Link className="product-tile glass" to="/products/atlas"><span className="product-icon p5"><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
                  <circle cx="16" cy="5" r="3" />
                  <circle cx="5" cy="24" r="3" />
                  <circle cx="27" cy="24" r="3" />
                  <path d="m14 8-7 13m11-13 7 13M8 24h16" />
                </svg></span><span>Atlas</span></Link>
          </div>
          <p className="product-note">Product maturity and availability vary. Conceptual architecture detail, not product evidence.</p>
        </div>
      </div>
    </section>
    <section className="chapter home-cases">
      <div className="wrap">
        <p className="eyebrow">Selected work</p>
        <h2>Technology built around real work.</h2>
        <p className="chapter-lede">Explore public commerce projects and the restaurant pilot driving our product development.</p>
        <div className="case-grid">
          <StoryCard id="hungry-guru" />
          <StoryCard id="3l-dubai" />
          <StoryCard id="golos-italia" />
        </div>
        <Link className="inline-link" to="/customer-stories">Explore selected work →</Link>
      </div>
    </section>
    <section className="company" id="company">
      <div className="wrap company-inner">
        <div>
          <p className="eyebrow">Built for the long view</p>
          <h2 tabIndex={-1}>Born in the UAE.<br />Built for the world.</h2>
          <p>Engineering intelligence around real work, with clear scope, responsible design and evidence that people can review.</p>
        </div>
        <div className="company-links">
          <Link to="/ai-infrastructure">AI Infrastructure <svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
              <path d="M6 16h19m-7-7 7 7-7 7" />
            </svg></Link>
          <Link to="/research">Frontier Research <svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
              <path d="M6 16h19m-7-7 7 7-7 7" />
            </svg></Link>
          <Link to="/trust">Trust &amp; Security <svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
              <path d="M6 16h19m-7-7 7 7-7 7" />
            </svg></Link>
          <Link to="/customer-stories">Selected work <svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
              <path d="M6 16h19m-7-7 7 7-7 7" />
            </svg></Link>
        </div>
      </div>
    </section>
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow">Work with us</p>
          <h2 tabIndex={-1}>Make the next<br />move count.</h2>
          <p>Choose a focused conversation about your goals. We will scope the next step together.</p>
        </div>
        <div className="contact-paths">
          <Link to={contactLink('Engineering project')}><span><small>01 / Enterprise</small><strong>Discuss a project</strong></span><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
              <path d="M6 16h19m-7-7 7 7-7 7" />
            </svg></Link>
          <Link to={contactLink('Product design partnership')}><span><small>02 / Design partners</small><strong>Discuss a design partnership</strong></span><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
              <path d="M6 16h19m-7-7 7 7-7 7" />
            </svg></Link>
          <Link to={contactLink('Investment & company')}><span><small>03 / Investors</small><strong>Discuss investment</strong></span><svg aria-hidden="true" fill="none" focusable="false" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 32 32">
              <path d="M6 16h19m-7-7 7 7-7 7" />
            </svg></Link>
        </div>
      </div>
    </section>
  </>;
}
