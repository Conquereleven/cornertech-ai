import { products, stories, introductions as editorialIntros } from './Portfolio';

const route = (id:string, path:string, h1:string, description:string, title=h1+' | CornerTech AI') =>
  ({id, path, copy:{h1, description, title}});

function editorial(id:string, path:string, key:keyof typeof editorialIntros) {
  const [label,h1,description] = editorialIntros[key];
  return route(id, path, h1, description, label+' | CornerTech AI');
}
export const publicRoutes = [
  route('home','/','Make intelligence work for your business.','AI-native software for commerce, operations and enterprise intelligence.','CornerTech AI — Intelligence, engineered.'),
  route('products','/products','Find the right tool for the work.','Explore products, pilots and research by task and area.','Products | CornerTech AI'),
  ...Object.values(products).map(p=>route(p.id, '/products/'+p.id, p.name, p.summary)),
  editorial('infrastructure','/ai-infrastructure','technology'),
  editorial('research','/research','research'),
  editorial('industries','/industries','industries'),
  editorial('solutions','/solutions','solutions'),
  editorial('institutions','/solutions/institutions','institutions'),
  editorial('stories','/customer-stories','stories'),
  ...Object.entries(stories).map(([id,s])=>route(id==='3l-dubai'?'3l':id,'/customer-stories/'+id,s.name,s.summary)),
  editorial('trust','/trust','trust'),
  editorial('company','/company','company'),
  route('contact','/contact','What would you like to solve?','Discuss a project, customer story, product or research collaboration with CornerTech AI.','Contact | CornerTech AI')
];
export type PublicPageId = string;
export const publicNavigation = [
  {
    "label": "Solutions",
    "href": "/solutions"
  },
  {
    "label": "Products",
    "href": "/products"
  },
  {
    "label": "Technology",
    "href": "/ai-infrastructure"
  },
  {
    "label": "Industries",
    "href": "/industries"
  },
  {
    "label": "Research",
    "href": "/research"
  },
  {
    "label": "Company",
    "href": "/company"
  }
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
 'og:image':'https://cornertech.ae/aurora/aurora-landscape-54b88c8a02.webp',
 'og:image:width':'1672', 'og:image:height':'941',
 'og:image:alt':'CornerTech AI — original conceptual artwork of the Aurora landscape',
 'twitter:card':'summary_large_image',
 'twitter:image':'https://cornertech.ae/aurora/aurora-landscape-54b88c8a02.webp',
 'twitter:image:alt':'CornerTech AI — original conceptual artwork of the Aurora landscape'
} as const;
