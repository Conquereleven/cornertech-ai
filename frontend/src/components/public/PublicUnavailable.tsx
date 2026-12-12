import { Link } from 'react-router-dom';

export function PublicUnavailable(){return <div className="page-intro"><main id="main" tabIndex={-1} className="wrap"><p className="eyebrow">CornerTech AI</p><h1 tabIndex={-1}>Page unavailable</h1><p style={{margin:'30px 0'}}>This page is not available on the public website. Private workspace access is not available here.</p><Link className="primary-cta" to="/">Back to CornerTech AI</Link></main></div>;}
