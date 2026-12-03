import { engineeredContent as content } from '../../config/publicContent';
const route = (id: string, path: string, h1: string, description: string) => ({ id, path, copy: { h1, title: `${id === 'home' ? 'Intelligence, Engineered' : h1} | CornerTech AI`, description } });
export const publicRoutes = [
 route('home','/',content.hero,'CornerTech AI builds enterprise applications and explores the infrastructure, institutional systems and research behind practical intelligence. Born in the UAE. Built for the world.'),
 route('products','/products','Intelligence, put to work.','Explore CornerTech AI applications and research with clear development stages and availability.'),
 ...content.products.map(p => route(p.id,`/products/${p.id}`,p.name,`${p.summary} ${p.stage}; customer availability is not announced.`)),
 route('infrastructure','/ai-infrastructure','The foundations of useful intelligence.','Explore model execution, context, identity and control workstreams at CornerTech AI. Maturity is stated per capability.'),
 route('research','/research','Progress begins with a better question.','Explore CornerTech AI research into adaptive learning, traceable intelligence and evaluation. Research is distinct from product availability.'),
 route('industries','/industries','Built around the work.','Engineering for commerce, institutions, trade and industrial workflows in the UAE and GCC.'),
 route('solutions','/solutions','From complexity to a working system.','Custom engineering, AI automation and systems integration, scoped to your operational needs.'),
 route('institutions','/solutions/institutions','Intelligence for institutional work.','Explore institutional coordination, obligation management and traceable decisions with honest product stages.'),
 route('stories','/customer-stories','Selected work. Clear boundaries.','A public project record for 3L Dubai. No invented metrics, endorsements or customer data.'),
 route('3l','/customer-stories/3l-dubai','3L Dubai.','A public project record for a food-commerce web experience. Scope and evidence are distinguished from outcomes.'),
 route('trust','/trust','Trust is an engineering responsibility.','How CornerTech AI approaches human oversight, data boundaries, truthful maturity and engagement-specific security requirements.'),
 route('company','/company','Born in the UAE. Built for the world.','CornerTech AI is building practical intelligent systems with a focus on enterprise applications, infrastructure, institutional intelligence and research.'),
 route('contact','/contact','Let’s build something that matters.','Discuss an engineering project, product design partnership, investment, infrastructure or research with CornerTech AI.')
];
export type PublicPageId = string;
export const publicNavigation = [
 {label:'Products',href:'/products'}, {label:'AI Infrastructure',href:'/ai-infrastructure'},
 {label:'Research',href:'/research'}, {label:'Company',href:'/company'}
];
export function publicMetadata(pathname: string) {
 const item = publicRoutes.find(r => r.path === (pathname.replace(/\/+$/, '') || '/'));
 return item ? {...item.copy,path:item.path,indexable:true} : {title:'Page unavailable | CornerTech AI',description:'The requested page is not available on the CornerTech AI public website.',path:'',indexable:false};
}
export function publicRobots(pathname:string,hostname:string) {
 return publicMetadata(pathname).indexable && ['cornertech.ae','www.cornertech.ae'].includes(hostname) ? 'index, follow' : 'noindex, nofollow';
}

// Reuse approved artwork; social previews describe the company, not a product UI.
export const publicSocial = {
 'og:type':'website', 'og:site_name':'CornerTech AI', 'og:locale':'en_AE',
 'og:image':'https://cornertech.ae/editorial/frontier.webp',
 'og:image:width':'2048', 'og:image:height':'683',
 'og:image:alt':'CornerTech AI — original conceptual artwork of an arch over a mountain horizon',
 'twitter:card':'summary_large_image',
 'twitter:image':'https://cornertech.ae/editorial/frontier.webp',
 'twitter:image:alt':'CornerTech AI — original conceptual artwork of an arch over a mountain horizon'
} as const;
