// Public, editorial content only. Customer stages are scoped to a product.
export const products = {
  "commerce": {
    "id": "commerce",
    "name": "CornerTech Commerce",
    "short": "Commerce",
    "pillar": "Enterprise Applications",
    "stage": "Private production foundation in activation",
    "headline": "Sell through a connected experience.",
    "summary": "Storefronts, catalog, cart and merchant order workflows.",
    "maturity": "Public commerce projects and a hosted private pilot are recorded. Shared SaaS merchant activation remains in progress.",
    "scope": [
      "Storefront and catalog",
      "Cart and order handoff",
      "Merchant operations"
    ],
    "cases": [
      "hungry-guru",
      "3l-dubai",
      "golos-italia"
    ]
  },
  "hyper-pos": {
    "id": "hyper-pos",
    "name": "Hyper POS",
    "short": "Hyper POS",
    "pillar": "Enterprise Applications",
    "stage": "Pilot qualification",
    "headline": "Make every sale count.",
    "summary": "Point-of-sale workflows for the way merchants work.",
    "maturity": "Golos Italia is the designated pilot. Staging and local qualification are recorded; a complete live rollout is not claimed.",
    "scope": [
      "Sales and order entry",
      "Cashier and shift workflows",
      "Operational handoff"
    ],
    "cases": [
      "golos-italia"
    ]
  },
  "cornerops": {
    "id": "cornerops",
    "name": "CornerOps One",
    "short": "CornerOps One",
    "pillar": "Enterprise Applications",
    "stage": "Pilot qualification",
    "headline": "Keep the operation connected.",
    "summary": "Coordinate orders, inventory, teams and operational intelligence.",
    "maturity": "Golos Italia is the designated operational pilot. Local and staging work is recorded; live merchant integration is not claimed.",
    "scope": [
      "Operational coordination",
      "Inventory and procurement workflows",
      "Human-supervised intelligence"
    ],
    "cases": [
      "golos-italia"
    ]
  },
  "council": {
    "id": "council",
    "name": "Council OS",
    "short": "Council OS",
    "pillar": "Institutional Intelligence",
    "stage": "Staging validation",
    "headline": "A clearer operating record.",
    "summary": "A workspace for institutional teams coordinating work, approvals and records.",
    "maturity": "Staging QA is tracked; production availability is pending.",
    "scope": [
      "Institutional workflows",
      "Approval coordination",
      "Operating records"
    ],
    "cases": []
  },
  "roketh": {
    "id": "roketh",
    "name": "ROKETH",
    "short": "ROKETH",
    "pillar": "AI Infrastructure",
    "stage": "Development / prototype",
    "headline": "Execution, with a record.",
    "summary": "An engineering workbench for model-assisted execution, evaluation and human oversight.",
    "maturity": "Prototype and evaluation work is recorded; customer availability is not announced.",
    "scope": [
      "Engineering execution",
      "Output evaluation",
      "Human oversight"
    ],
    "cases": []
  },
  "regtech": {
    "id": "regtech",
    "name": "CornerTech RegTech",
    "short": "RegTech",
    "pillar": "Institutional Intelligence",
    "stage": "Local prototype",
    "headline": "Make obligations traceable.",
    "summary": "Exploring a shared register for obligations, ownership and supporting evidence.",
    "maturity": "Synthetic testing is recorded; scope, rights and commercial readiness remain under validation.",
    "scope": [
      "Obligation register",
      "Ownership and follow-up",
      "Evidence organization"
    ],
    "cases": []
  },
  "atlas": {
    "id": "atlas",
    "name": "Atlas Agent",
    "short": "Atlas",
    "pillar": "Institutional Intelligence",
    "stage": "Research",
    "headline": "Start with the source.",
    "summary": "Research into traceable trade opportunity intelligence.",
    "maturity": "Business discovery is recorded; commercial runtime availability is not claimed.",
    "scope": [
      "Source-led research",
      "Opportunity qualification",
      "Human review"
    ],
    "cases": []
  },
  "axiora": {
    "id": "axiora",
    "name": "Axiora AI",
    "short": "Axiora AI",
    "pillar": "Frontier Research",
    "stage": "Research",
    "headline": "Study how intelligence adapts.",
    "summary": "Research into adaptive learning and experimental intelligent systems.",
    "maturity": "Small-system experimental evaluation is distinct from generally available models.",
    "scope": [
      "Adaptive learning",
      "Small-system experiments",
      "Evaluation methods"
    ],
    "cases": []
  },
  "frontier-research": {
    "id": "frontier-research",
    "name": "Frontier Research",
    "short": "Frontier Research",
    "pillar": "Frontier Research",
    "stage": "Research",
    "headline": "Better questions. Testable systems.",
    "summary": "A research direction for evaluating adaptive, predictive and decision systems.",
    "maturity": "Research direction, not a claim of deployed general intelligence.",
    "scope": [
      "Decision systems",
      "Temporal evaluation",
      "Reproducible experiments"
    ],
    "cases": []
  }
} as const;

export const stories = {
  "hungry-guru": {
    "name": "Hungry Guru",
    "sector": "Food & direct commerce",
    "stage": "Public storefront · live",
    "headline": "A direct digital storefront.",
    "summary": "A customer-facing food commerce experience with product selection, pack options and ordering.",
    "evidence": "Public storefront release verified on 12 December 2026. The existing storefront is separate from the shared Commerce SaaS migration; unified merchant activation remains in progress.",
    "scope": [
      "Product presentation and catalog",
      "Customer selection and cart experience",
      "Order and checkout pathways"
    ],
    "products": [
      "commerce"
    ],
    "url": "https://hungry-guru.com/",
    "public_note": "No conversion, revenue, transaction count or endorsement is claimed."
  },
  "3l-dubai": {
    "name": "3L Dubai",
    "sector": "Bakery & food commerce",
    "stage": "Public web experience · live",
    "headline": "A digital front door for food commerce.",
    "summary": "An independent food-commerce web experience for bakery and cake discovery, configurable products and online ordering.",
    "evidence": "The public V3.2 project record and December commercial release are verified. This is a related commerce engineering case, not a claim that 3L is migrated to the shared Commerce SaaS.",
    "scope": [
      "Product and category discovery",
      "Product selection and options",
      "Ordering experience"
    ],
    "products": [
      "commerce"
    ],
    "url": null,
    "public_note": "No customer records, private operational UI or measured business outcomes are reproduced."
  },
  "golos-italia": {
    "name": "Golos Italia",
    "sector": "Restaurant & hospitality",
    "stage": "Private beta / designated pilot",
    "headline": "Connect the front of house to the operation.",
    "summary": "A restaurant use case spanning digital commerce, point of sale and operational coordination.",
    "evidence": "Commerce's hosted private storefront beta is verified with synthetic data. Hyper POS and CornerOps One are designated Golos Italia pilots in qualification. Public commercial activation, actual merchant acceptance and live integrations remain separately gated.",
    "scope": [
      "Commerce: storefront, catalog and order journey",
      "Hyper POS: sales and cashier workflow direction",
      "CornerOps One: restaurant operations and inventory workflow direction"
    ],
    "products": [
      "commerce",
      "hyper-pos",
      "cornerops"
    ],
    "url": null,
    "public_note": "Private pilot. No public beta URL, real order, payment, accounting integration or live rollout is represented."
  }
} as const;

export type ProductId = keyof typeof products;
export type StoryId = keyof typeof stories;

export const caseCopy: Partial<Record<ProductId, Partial<Record<StoryId, {stage: string; summary: string}>>>> = {
  "commerce": {
    "hungry-guru": {
      "stage": "Public storefront · live",
      "summary": "A customer-facing food commerce experience with product selection, pack options and ordering."
    },
    "3l-dubai": {
      "stage": "Related commerce project · live website",
      "summary": "An independent food-commerce web experience for bakery and cake discovery, configurable products and online ordering."
    },
    "golos-italia": {
      "stage": "Hosted private beta",
      "summary": "Storefront, catalog and merchant workflow rehearsals; commercial activation is pending."
    }
  },
  "hyper-pos": {
    "golos-italia": {
      "stage": "Designated POS pilot · qualification",
      "summary": "Point-of-sale and cashier workflow qualification for the restaurant. Live rollout is not claimed."
    }
  },
  "cornerops": {
    "golos-italia": {
      "stage": "Designated operations pilot · qualification",
      "summary": "Restaurant coordination, orders, inventory and operational intelligence in a pilot setting."
    }
  }
};

export const searchEntries = [
  ...Object.values(products).map(p => ({name: p.name, detail: p.summary, url: '/products/' + p.id})),
  ...Object.entries(stories).map(([slug, s]) => ({name: s.name, detail: s.summary, url: '/customer-stories/' + slug})),
  ...[
  {
    "name": "Intelligent Commerce",
    "detail": "Connect storefronts, sales and merchant operations.",
    "url": "/solutions"
  },
  {
    "name": "Business Operations",
    "detail": "Connect workflows, teams and operational intelligence.",
    "url": "/solutions"
  },
  {
    "name": "Enterprise AI Solutions",
    "detail": "Engineer intelligent systems around complex organizational constraints.",
    "url": "/solutions"
  },
  {
    "name": "Research",
    "detail": "Frontier intelligence research",
    "url": "/research"
  },
  {
    "name": "AI Infrastructure",
    "detail": "Execution, context and control",
    "url": "/ai-infrastructure"
  }
]
];
