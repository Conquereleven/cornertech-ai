import { Link } from 'react-router-dom';

export function PublicUnavailable(){return <div className="e-site"><main id="main" tabIndex={-1} className="e-intro"><p className="e-eyebrow">CornerTech AI</p><h1 tabIndex={-1}>Page unavailable</h1><p style={{margin:'30px 0'}}>This page is not available on the public website. Private workspace access is not available here.</p><Link className="e-action" to="/">Back to CornerTech AI</Link></main></div>;}
