import { useRef, useState } from 'react';
import { ArrowDown, CircleCheck, FileCheck2, Layers, Maximize2, ScanLine, X } from 'lucide-react';
import { AuroraArt } from './AuroraArt';
import { products, type ProductId } from './Portfolio';

const excerpts = {
  commerce: ['Storefront catalog','A walnut tray marked sold out and a reading lamp listed separately.'],
  'hyper-pos': ['Cashier order review','One espresso in review, with quantity controls and a note for the kitchen.'],
  cornerops: ['Inventory by location','Inventory summary with two items at par and no active shortage.'],
  council: ['Board meeting record','Board review with actions for attendance, minutes and follow-up.'],
} as const;
type Surface = keyof typeof excerpts;

function Capture({id}: {id:Surface}) {
  const [label,description] = excerpts[id];
  const dialog=useRef<HTMLDialogElement>(null);
  const image=<div className="excerpt-media">
    {id==='commerce' && <img src="/evidence/catalog.png" width="390" height="398" alt={description}/>}
    {id==='hyper-pos' && <img src="/evidence/review.png" width="390" height="390" alt={description}/>}
    {id==='cornerops' && <>
      <img src="/evidence/stock-dark.png" width="750" height="346" alt={description}/>
      <img className="stock-light" src="/evidence/stock-light.png" width="750" height="346" alt={description}/>
    </>}
    {id==='council' && <img src="/evidence/meeting.png" width="510" height="279" alt={description}/>}
  </div>;
  return <figure className={'capture glass capture-'+id}>
    <figcaption><span>{label}</span><span>Test data</span></figcaption>
    {image}
    <button type="button" className="inspect" onClick={()=>dialog.current?.showModal()} aria-haspopup="dialog">
      <Maximize2 size={16} aria-hidden="true"/>View screenshot
    </button>
    <dialog ref={dialog} className="inspect-dialog" aria-label={label}>
      <div className="step-counter"><strong>{products[id].short}</strong>
        <button className="close-search" aria-label="Close screenshot" onClick={()=>dialog.current?.close()}><X aria-hidden="true"/></button>
      </div>
      <p>Actual software · Synthetic example · Screen excerpt</p>
      {image}
      <p>{description}</p>
    </dialog>
  </figure>;
}

function Workflow({id}: {id:ProductId}) {
  const [active,setActive]=useState(0);
  const steps=products[id].steps;
  return <section className="step-deck glass">
    <div className="step-counter"><span className="micro">Illustrative workflow</span><span>0{active+1} / 03</span></div>
    <div role="group" aria-label="Explore the workflow" className="step-buttons">
      {steps.map(([label],i)=><button key={label} aria-pressed={i===active} onClick={()=>setActive(i)}>{label}</button>)}
    </div>
    <p aria-live="polite">{steps[active][1]}</p>
  </section>;
}

function DecisionTest({id}: {id:'regtech'|'roketh'}) {
  const [missing,setMissing]=useState(true);
  const policy=id==='regtech';
  return <div className="decision-test glass">
    <div className="demo-label">{policy?<FileCheck2 aria-hidden="true"/>:<ScanLine aria-hidden="true"/>} Illustrative {policy?'review':'evaluation'}</div>
    <h2>{policy?'Is the supplier review complete?':'Can we promise delivery tomorrow?'}</h2>
    <div className="step-buttons" role="group" aria-label="Change the evidence">
      <button aria-pressed={missing} onClick={()=>setMissing(true)}>{policy?'Unsigned':'Dispatch only'}</button>
      <button aria-pressed={!missing} onClick={()=>setMissing(false)}>{policy?'Signed':'Date confirmed'}</button>
    </div>
    <div aria-live="polite">
      <p>{policy
        ? missing?'The file contains an unsigned checklist.':'The record includes the owner’s signature and review date.'
        : missing?'The carrier confirms dispatch but gives no arrival date.':'The carrier’s latest notice lists delivery tomorrow.'}</p>
      <strong>{missing?'Hold for evidence':'Ready for human review'}</strong>
      <p>{policy
        ? missing?'Ask procurement for the signed record.':'The reviewer checks the signature and renewal period before deciding.'
        : missing?'Remove the promise from the draft. Ask for an estimate.':'A dispatcher checks the notice before approving the reply.'}</p>
    </div>
  </div>;
}

export function ProductExhibit({id}: {id:ProductId}) {
  switch(id) {
    case 'commerce': return <div className="shelf">
      <div className="shelf-art"><AuroraArt kind="commerce"/><Capture id={id}/></div>
      <Workflow id={id}/>
    </div>;
    case 'hyper-pos': return <div className="till">
      <Capture id={id}/>
      <ol aria-label="Illustrative handover">{['Check the item','Confirm changes','Brief the next shift'].map((label,i)=>
        <li key={label}><span>0{i+1}</span>{label}</li>)}</ol>
    </div>;
    case 'cornerops': return <div className="stock-report">
      <Capture id={id}/>
      <p><Layers aria-hidden="true"/>Compare stock on hand with the items needed for the next orders.</p>
    </div>;
    case 'council': return <div className="board-file">
      <div className="docket"><FileCheck2 aria-hidden="true"/>Meeting agenda</div>
      <Capture id={id}/>
      <p><ArrowDown aria-hidden="true"/>Next, record the decision and assign follow-up.</p>
    </div>;
    case 'roketh': case 'regtech': return <DecisionTest id={id}/>;
    default: return <div className={'study-art study-'+id}>
      <AuroraArt kind={id}/>
      <p className="micro">Concept illustration · {id==='atlas'?'Source tracing':id==='axiora'?'Learning and retention':'Forecast horizons'}</p>
    </div>;
  }
}

const roles = [
  ['Commerce','Guest','A guest selects chicken with salad and reviews the order before asking to change the side.'],
  ['Hyper POS','Cashier','The guest asks for fries instead. The cashier reads back the change and flags the side for the next shift.'],
  ['CornerOps One','Manager','Two open orders need the last portion of fries. The manager checks with the kitchen before promising a time.']
] as const;

export function OrderRehearsal() {
  const [available,setAvailable]=useState(false);
  return <section id="rehearsal" className="rehearsal wrap work-strip" aria-labelledby="demo-order">
    <div className="strip-heading">
      <div><p className="eyebrow">DEMO-01 · Synthetic order</p><h2 id="demo-order">One side dish changes the handover.</h2></div>
      <p>This illustration follows the same order across three roles. The products were tested separately. No live order passes between them.</p>
    </div>
    <ol className="role-strip">{roles.map(([product,role,task],i)=><li key={role}>
      <span className="micro">0{i+1} / {product}</span><h3>{role}</h3><p>{task}</p>
      <strong>{['Chicken + salad','Salad → fries','2 orders · 1 portion'][i]}</strong>
    </li>)}</ol>
    <div className="fork glass">
      <div><h3>What does the kitchen confirm?</h3>
        <div className="step-buttons" role="group" aria-label="Kitchen response">
          <button aria-pressed={!available} onClick={()=>setAvailable(false)}>One portion left</button>
          <button aria-pressed={available} onClick={()=>setAvailable(true)}>More prepared</button>
        </div>
      </div>
      <div aria-live="polite"><span className="demo-label"><CircleCheck aria-hidden="true"/>Manager’s decision</span>
        <h3>{available?'Confirm the revised side':'Hold the substitution'}</h3>
        <p>{available?'The kitchen has enough for both orders. The manager tells the next cashier to confirm fries with the guest.':'The manager asks the cashier to offer salad or a wait. Keep the order open until the guest chooses.'}</p>
      </div>
    </div>
  </section>;
}
