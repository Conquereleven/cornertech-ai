import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';
import { products, stories, type ProductId, type StoryId } from './Portfolio';
import { AuroraArt } from './AuroraArt';

const topics = ['Engineering project', 'Product design partnership', 'Investment & company', 'AI Infrastructure', 'Research', 'Security requirements', 'Institutional workflows', 'Technology partnership', 'Pilot proposal'] as const;
type ProductName = typeof products[ProductId]['name'];
type StoryName = typeof stories[StoryId]['name'];
export type Intent = typeof topics[number] | ProductName | StoryName | `${ProductName} design partnership` | `${ProductName} collaboration`;
type Choice = {value: Intent; label: string};
const groups: {name:string; items: Choice[]}[] = [
  {name:'Conversations',items:topics.map((value, i) => ({value,label:['Engineering','Design partnership','Investment','AI infrastructure','Research','Security','Institutions','Tech partnership','Pilot proposal'][i]}))},
  {name:'Customer stories',items:Object.values(stories).map(s => ({value:s.name,label:s.name}))},
  {name:'Products',items:Object.values(products).map(p => ({value:p.name,label:p.short}))},
  {name:'Design partnerships',items:Object.values(products).map(p => ({value:`${p.name} design partnership`,label:(p.id==='frontier-research'?'Frontier':p.short) + ' design'}))},
  {name:'Scientific collaboration',items:Object.values(products).filter(p=>p.stage==='Research').map(p => ({value:`${p.name} collaboration`,label:p.id==='frontier-research'?'Frontier study':p.short+' study'}))},
];
const choices = groups.flatMap(g=>g.items);
export function contactLink(intent:Intent, source?:ProductId) {
  return '/contact?intent=' + encodeURIComponent(intent) + (source ? '&from=' + source : '');
}
export function relatedSource(story:StoryId, source:unknown) {
  return stories[story].products.find(id => id === source);
}
function decode(search:string) {
  const params = new URLSearchParams(search);
  const requested = params.getAll('intent');
  const value = requested.length === 1
    ? choices.find(x=>x.value===requested[0])?.value ?? topics[0]
    : topics[0];
  const story = Object.values(stories).find(s=>s.name===value);
  const source = params.getAll('from').length===1 ? story?.products.find(id=>id===params.get('from')) : undefined;
  return {value, source};
}
export function Inquiry() {
  const {search} = useLocation();
  const [selection, setSelection] = useState(()=>decode(''));
  useEffect(()=>setSelection(decode(search)),[search]);
  const {value,source}=selection;
  const subject = 'CornerTech AI — ' + value + (source ? ' · ' + products[source].name : '');
  const encoded = encodeURIComponent(subject);
  const email = 'mailto:' + siteConfig.contactEmail + '?subject=' + encoded;
  const chat = siteConfig.whatsappUrl && siteConfig.whatsappUrl + '?text=' + encoded;
  return <section className="inquiry-page">
    <div className="wrap inquiry-layout">
      <div className="inquiry-heading">
        <p className="eyebrow">Contact · CornerTech AI</p>
        <h1 tabIndex={-1}>What would you like to solve?</h1>
        <p>Tell us what your team is trying to do, where it gets stuck and what a better outcome would look like.</p>
        <AuroraArt kind="contact"/>
      </div>
      <div className="inquiry-panel">
        <h2>Start a conversation</h2>
        <label htmlFor="inquiry">I’d like to discuss</label>
        <select id="inquiry" value={value} onChange={e=>{
          const selected=choices.find(c=>c.value===e.target.value);
          if(selected)setSelection({value:selected.value,source:undefined});
        }}>
          {groups.map(g=><optgroup key={g.name} label={g.name}>{g.items.map(x=><option key={x.value} value={x.value}>{x.label}</option>)}</optgroup>)}
        </select>
        <div className="subject" role="status"><span className="micro">Inquiry subject</span><strong>{subject}</strong></div>
        <a className="primary-cta" href={email} id="email-link">Prepare email ↗</a>
        <p className="fine">Both email links use this subject. {chat&&'WhatsApp opens a draft with the same text. '}You choose whether to send it. Leave out sensitive details.</p>
        <div className="contact-direct">
          <a href={email}>{siteConfig.contactEmail}</a>
          {chat && <a href={chat} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>}
        </div>
        <Link to="/trust#cornertech-connect-privacy" className="fine">CornerTech Connect privacy notice →</Link>
      </div>
    </div>
  </section>;
}
