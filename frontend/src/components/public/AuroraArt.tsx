import type { ProductId, StoryId } from './Portfolio';

type Motif = ProductId | StoryId | 'company' | 'trust' | 'technology' | 'products' | 'solutions' | 'industries' | 'stories' | 'research' | 'institutions' | 'contact';
const series = (n: number) => Array.from({length:n}, (_,i) => i);

// Native conceptual artwork. Stable namespaces keep gradients local, including during hydration.
export function AuroraArt({kind, compact = false, step = 0}: {kind: Motif; compact?:boolean; step?:number}) {
  const key = (compact ? 'tile-' : 'scene-') + kind;
  const paint = (name:string) => 'url(#' + key + name + ')';
  const edge = paint('edge'), face = paint('face'), side = paint('side'), frost = paint('frost');
  const ice = 'var(--art-ice)', violet = 'var(--art-violet)';
  const slab = (x:number, y:number, w:number, depth:number, h:number, index:number) =>
    <g key={index} transform={`translate(${x} ${y})`} stroke={edge} strokeWidth="1.5" strokeLinejoin="round">
      <path d={`M${-w} 0 L0 ${depth} ${w} 0 v${h} L0 ${depth+h} ${-w} ${h}Z`} fill={side}/>
      <path d={`M${-w} 0 L0 ${-depth} ${w} 0 0 ${depth}Z`} fill={face}/>
      <path d={`M${-w} 0 L0 ${depth}v${h}l${-w} ${-depth}Z`} fill={frost} opacity=".6"/>
      <path d={`M${-w+4} 5 L0 ${depth+5} ${w-4} 5`} fill="none" opacity=".58"/>
    </g>;
  function bag(x:number, y:number, scale:number, i:number) {
    return <g key={i} transform={`translate(${x} ${y}) scale(${scale})`} stroke={edge} strokeWidth="2" strokeLinejoin="round">
      <path d="M-84 -50 L-22 -77 100 -44 46 -12Z" fill={side}/>
      <path d="M46 -12 L100 -44 117 86 48 125Z" fill={side}/>
      <path d="M-84 -50 L46 -12 48 125 -101 79Z" fill={face}/>
      <path d="M-84 -50 L46 -12 48 125 -101 79Z" fill={frost}/>
      <path d="M73 -28 80 70 48 125 M80 70l37 16 M-97 74l140 44" fill="none" opacity=".68"/>
      <path d="M-53 -23 Q-53 -150 -8 -112 Q18 -94 12 -4 M-16 -65 Q-8 -132 19 -119 Q50 -107 48 -58" strokeWidth="8" fill="none" strokeLinecap="round"/>
      <path d="M-53 -23 Q-53 -150 -8 -112 Q18 -94 12 -4" stroke="white" opacity=".7" fill="none"/>
      <path d="M-47 33 -29 56 4 26" fill="none" strokeWidth="6" strokeLinecap="round"/>
    </g>;
  }
  function documentSheet(receipt:boolean) {
    return <g transform="translate(304 176) skewY(-12)">
      {series(3).map(i=><g key={i} transform={`translate(${(i-2)*20} ${(i-2)*14})`} opacity={i===2?1:.45}>
        <path d={receipt?'M-78 -108H78V108l-13 -9 -13 9 -13 -9 -13 9 -13 -9 -13 9 -13 -9 -13 9 -13 -9 -13 9 -13 -9 -13 9Z':'M-78 -108H38L78 -68V108H-78Z'} fill={i===2?face:side} stroke={edge} strokeWidth="2"/>
      </g>)}
      {!receipt&&<path d="M38 -108V-68H78" stroke={edge} fill={frost}/>}
      <g stroke={edge} strokeLinecap="round">
        <path d="M-48 -68h51 M-48 -37h94 M-48 -17h74 M-48 3h86 M-48 23h39" strokeWidth="5"/>
        {receipt&&series(19).map(i=><path key={i} d={`M${-48+i*4} 50v26`} stroke={ice} strokeWidth={1+i%3}/>)}
      </g>
      {kind==='regtech' ? <g stroke={edge}>
        <path d="M92 64l45 56" strokeWidth="18" strokeLinecap="round"/>
        <circle cx="59" cy="27" r="53" fill={side} strokeWidth="5"/>
        <path d="M30 9h56 M30 26h43 M30 43h52" strokeWidth="5"/>
        <circle cx="59" cy="27" r="46" fill={frost}/>
      </g> : <>
        <circle cx="65" cy="66" r="43" fill={side} stroke={edge} strokeWidth="2"/>
        <path d="M45 65 60 80 86 50" stroke={edge} strokeWidth="7" strokeLinecap="round" fill="none"/>
      </>}
    </g>;
  }
  function cake() {
    return <g transform="translate(302 208)" stroke={edge} strokeWidth="1.6">
      {series(3).map(i=><g key={i} transform={`translate(0 ${32-i*40})`}>
        <path d="M-119 0v24a119 43 0 0 0 238 0V0Z" fill={i===1?face:side}/>
        <ellipse rx="119" ry="43" fill={face}/><ellipse rx="106" ry="36" fill={frost}/>
      </g>)}
      {series(8).map(i=><path key={i} d="M-9 1Q-18 -21 0 -32 Q21 -9 9 2Q0 9 -9 1" transform={`translate(${Math.round(87*Math.cos(i*Math.PI/4))} ${Math.round(-50+29*Math.sin(i*Math.PI/4))})`} fill={face}/>)}
      <path d="M0 -45V-132" stroke={ice} strokeWidth="9"/><path d="M0 -138Q-17 -143 3 -168Q18 -137 0 -138" fill={edge}/>
    </g>;
  }
  function constellation() {
    return <g transform="translate(300 180)" fill="none" stroke={edge}>
      {kind==='atlas'&&<circle r="100" fill={face} opacity=".83"/>}
      <circle r="101" fill={frost} strokeWidth="2"/>
      {series(13).map(i=><ellipse key={i} rx={9+i*7.5} ry="100" transform={`rotate(${kind==='atlas'? -23:i*14})`} opacity=".62"/>)}
      {series(4).map(i=><ellipse key={i} rx={158+i*18} ry={38+i*7} transform={`rotate(${-28+i*4})`} opacity=".78"/>)}
      <circle cx="-126" cy="79" r="8" fill={ice}/><circle cx="153" cy="-19" r="6" fill={violet}/>
      {kind==='atlas'?<path d="M-78 0H78 M0 -99V99 M-52 -32l52 78 40 -65" strokeWidth="2"/>:
        <circle r="37" fill={paint('orb')}/>}
    </g>;
  }
  function subject() {
    switch(kind) {
      case 'commerce': return bag(305,166,1.08,0);
      case 'hungry-guru': return <>{slab(217,164,76,34,92,0)}{slab(372,125,81,37,98,1)}{slab(329,210,72,35,90,2)}
        <g stroke={edge} fill="none" strokeWidth="6"><path d="M180 147l77 35v87M334 105l77 38v93M292 192l77 36v89"/></g></>;
      case '3l-dubai': return cake();
      case 'golos-italia': return <g stroke={edge} strokeWidth="2">
        <ellipse cx="300" cy="246" rx="164" ry="45" fill={side}/><ellipse cx="300" cy="239" rx="165" ry="42" fill={face}/>
        <path d="M166 230a134 134 0 0 1 268 0a134 34 0 0 1 -268 0" fill={face}/>
        <path d="M188 213Q197 134 274 110M172 226Q292 281 427 225" strokeWidth="5" fill="none"/>
        <circle cx="300" cy="84" r="15" fill={side}/></g>;
      case 'hyper-pos': return documentSheet(true);
      case 'council': return <g transform="translate(300 183)" stroke={edge} strokeWidth="2">
        <ellipse rx="135" ry="79" fill={side}/><ellipse cy="-14" rx="135" ry="79" fill={face}/>
        <ellipse cy="-14" rx="103" ry="55" fill={frost}/>
        {series(8).map(i=><circle key={i} cx={Math.round(158*Math.cos(i*Math.PI/4))} cy={Math.round(-14+113*Math.sin(i*Math.PI/4))} r="18" fill={paint('orb')}/>)}
        <path d="M-34 -10l24 21 50 -50" strokeWidth="8" strokeLinecap="round"/>
      </g>;
      case 'regtech': case 'institutions':return documentSheet(false);
      case 'cornerops': case 'industries': return <>{slab(210,177,82,41,78,0)}{slab(389,177,82,41,78,1)}{slab(300,228,82,41,78,2)}{slab(300,105,82,41,78,3)}</>;
      case 'trust':return <g fill={face} stroke={edge} strokeWidth="2"><path d="M300 53Q354 90 410 91Q418 235 300 307Q182 235 190 91Q246 90 300 53Z"/><path d="M300 78Q354 109 389 109Q393 219 300 282Q207 219 211 109Q248 109 300 78Z" fill={frost}/><path d="M253 169l32 32 66 -69" fill="none" strokeWidth="11" strokeLinecap="round"/></g>;
      case 'company':return <g stroke={edge} strokeWidth="1.2">{[48,82,64,142,93,196,251,134,95,138,57,103,41].map((h,i)=><g key={i} transform={`translate(${80+i*34} 273)`}><path d={`M0 0V-${h*.72}l21 -12V0`} fill={side}/><path d={`M21 0V-${h}l10 10V0`} fill={face}/><path d={`M8 -14V-${h*.6}M14 -16V-${h*.64}`} opacity=".6"/></g>)}<path d="M305 22V0M84 283H526M106 294H491" /></g>;
      case 'contact': return <g transform="translate(296 180) rotate(-12)" stroke={edge} strokeWidth="2">
        <rect x="-128" y="-81" width="256" height="162" rx="12" fill={face}/><path d="M-127 -74 0 20 127 -74 M-125 78 -28 0M125 78 28 0" fill={frost}/></g>;
      case 'axiora': return <g transform="translate(300 180) rotate(-24)">
        {series(27).map(i=><ellipse key={i} rx={16+Math.abs(i-13)*3} ry={48+Math.abs(i-13)*4}
          transform={`translate(${(i-13)*12} ${Math.round(46*Math.sin(i*Math.PI/13))}) rotate(${i*7})`}
          stroke={edge} strokeWidth="2.6" fill={face} fillOpacity=".33"/>)}
        {[0,13,26].map(i=><circle key={i} cx={(i-13)*12} r={step===i/13?22:11} fill={paint('orb')}/>)}
      </g>;
      case 'research': case 'atlas': case 'frontier-research':return constellation();
      default:return <>{series(3).map(i=>slab(303,246-i*66,154,67,19,i))}
        <g fill="none" stroke={edge}><path d="M240 114l63 -30 63 30 -63 30Z" strokeWidth="3"/>
        {series(7).map(i=><path key={i} d={`M${264+i*13} ${167+i*5}v92`} strokeDasharray="3 5"/>)}</g></>;
    }
  }
  const ribbon = kind==='research'||kind==='frontier-research'||kind==='axiora';
  return <svg className={'aurora-art motif-'+kind} viewBox="0 0 600 360" fill="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={key+'edge'} x1="0" y1=".1" x2=".9" y2="1">
        <stop stopColor={ice}/><stop offset=".46" stopColor="var(--art-highlight)"/><stop offset="1" stopColor={violet}/>
      </linearGradient>
      <linearGradient id={key+'face'} x1=".1" y1="0" x2=".95" y2="1">
        <stop stopColor="#bbffff"/><stop offset=".15" stopColor="#55cbdc" stopOpacity=".8"/><stop offset=".5" stopColor="#4869ba" stopOpacity=".64"/><stop offset=".86" stopColor="#9b86ef" stopOpacity=".9"/><stop offset="1" stopColor="#e0d6ff"/>
      </linearGradient>
      <linearGradient id={key+'side'} x1="0" x2="1" y1=".6" y2=".2">
        <stop stopColor="#264775"/><stop offset=".45" stopColor="#54499e"/><stop offset=".7" stopColor="#372f86"/><stop offset="1" stopColor="#738bd9"/>
      </linearGradient>
      <linearGradient id={key+'frost'} x1="0" y1="0" x2=".9" y2=".7">
        <stop stopColor="#eaffff" stopOpacity=".84"/><stop offset=".48" stopColor="#d2fcff" stopOpacity=".11"/><stop offset=".51" stopColor="#6570da" stopOpacity=".22"/><stop offset="1" stopColor="#69e3f0" stopOpacity=".38"/>
      </linearGradient>
      <radialGradient id={key+'orb'} cx=".3" cy=".2" r=".85"><stop stopColor="#fff"/><stop offset=".32" stopColor="#99edf8"/><stop offset=".8" stopColor="#6463ca"/><stop offset="1" stopColor="#bcacff"/></radialGradient>
      <radialGradient id={key+'pool'}><stop stopColor={ice} stopOpacity=".45"/><stop offset="1" stopColor={violet} stopOpacity="0"/></radialGradient>
    </defs>
    {!compact && <>
      <ellipse cx="300" cy="300" rx="240" ry="50" fill={paint('pool')}/>
      <g stroke={edge} opacity=".38">{series(5).map(i=><ellipse key={i} cx="300" cy="281" rx={140+29*i} ry={30+6*i} strokeDasharray={i%2?'2 7':undefined}/>)}</g>
      <g stroke={edge} opacity=".57">{series(ribbon?29:14).map(i=><path key={i} strokeWidth={i===0?2:.74} d={ribbon?
        `M-12 ${135+3*i} C142 ${440-i*8} 135 ${-125+10*i} 320 185 S506 ${425-i*12} 609 ${101+i*4}`:
        `M-10 ${167+6*i}C120 ${176-5*i} 211 ${391-5*i} 316 244 S468 ${66+9*i} 631 ${129+3*i}`}/>)}</g>
      <g fill={edge}>{series(24).map(i=><circle key={i} cx={44+(i*137)%512} cy={24+(i*i*17)%232} r={i%5===0?2.6:1} opacity={.4+(i%4)*.16}/>)}</g>
    </>}
    <g className="art-object" transform={compact?'translate(-30 -18) scale(1.1)':undefined}>{subject()}</g>
    {!compact && <g className="art-marker" transform={['translate(113 203)','translate(453 98)','translate(481 245)'][step]}>
      <circle r="15" fill={paint('pool')}/><circle r="5" fill={paint('orb')} stroke={edge}/><path d="M-19 0H19M0 -19V19" stroke={edge}/>
    </g>}
  </svg>;
}
