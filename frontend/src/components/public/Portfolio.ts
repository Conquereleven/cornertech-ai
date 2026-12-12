// Public editorial registry. The same product IDs drive detail, search and reciprocal case links.
export const products = {
  commerce: {
    id: 'commerce', name: 'CornerTech Commerce', short: 'Commerce', pillar: 'Enterprise Applications',
    stage: 'Private beta', headline: 'Carry every choice from shelf to order.',
    summary: 'Give shoppers a clear way to choose a pack or variant. Give your team the same details when it is time to prepare the order.',
    maturity: 'The shared platform is in private beta. Work to open it to merchants is under way.',
    steps: [
      ['Choose', 'A shopper compares available variants and selects a pack size.'],
      ['Review', 'The cart shows the selection and quantity together so the shopper can correct a mistake.'],
      ['Prepare', 'The merchant needs the same product, variant and quantity to prepare the order.'],
    ],
    cases: ['hungry-guru', '3l-dubai', 'golos-italia']
  },
  'hyper-pos': {
    id: 'hyper-pos', name: 'Hyper POS', short: 'Hyper POS', pillar: 'Enterprise Applications',
    stage: 'Pilot qualification', headline: 'Make a busy shift easier to hand over.',
    summary: 'Keep item choices, corrections and open orders together so the next cashier knows exactly where to pick up.',
    maturity: 'Golos Italia is the designated pilot. Restaurant rollout is pending.',
    steps: [
      ['Take order', 'The cashier chooses an item and reads the options back to the guest.'],
      ['Check', 'A change to the order stays visible for the cashier to confirm before service.'],
      ['Hand over', 'At shift change, the next cashier reviews open items with the outgoing team.'],
    ],
    cases: ['golos-italia']
  },
  cornerops: {
    id: 'cornerops', name: 'CornerOps One', short: 'CornerOps One', pillar: 'Enterprise Applications',
    stage: 'Pilot qualification', headline: 'Find the orders that need a decision.',
    summary: 'See where an order depends on stock or a supplier. Put the exception in front of the manager who can resolve it.',
    maturity: 'Golos Italia is the designated pilot site. The team is checking readiness before any live connection.',
    steps: [
      ['Orders', 'A shift manager reviews the orders due for preparation.'],
      ['Stock', 'The manager compares the items needed with stock on hand and flags a shortage.'],
      ['Decision', 'A person chooses whether to replenish, reassign the work or contact the guest.'],
    ],
    cases: ['golos-italia']
  },
  council: {
    id: 'council', name: 'Council OS', short: 'Council OS', pillar: 'Institutional Intelligence',
    stage: 'In testing', headline: 'Keep the reason behind each approval.',
    summary: 'Bring the request, supporting document and responsible reviewer together so a later decision can be traced back to its source.',
    maturity: 'Teams are testing the approval process with sample records. Public access is pending.',
    steps: [
      ['Request', 'A coordinator attaches the proposed change and the source document.'],
      ['Review', 'The assigned reviewer checks the evidence and asks for any missing details.'],
      ['Record', 'The decision, author and supporting material stay together for the next review.'],
    ], cases: []
  },
  roketh: {
    id: 'roketh', name: 'ROKETH', short: 'ROKETH', pillar: 'AI Infrastructure',
    stage: 'Prototype', headline: 'Decide when an AI result is ready to use.',
    summary: 'Give engineers a way to compare model output with a defined task, inspect failures and send the result to a human reviewer.',
    maturity: 'An engineering prototype for evaluation. Customer access has not opened.',
    steps: [
      ['Task', 'Define the input, expected answer and conditions that should stop the task.'],
      ['Evaluate', 'Compare a candidate result with the expected answer and flag any unsupported claim.'],
      ['Review', 'An engineer checks the trace and decides whether to accept, revise or reject the result.'],
    ], cases: []
  },
  regtech: {
    id: 'regtech', name: 'CornerTech RegTech', short: 'RegTech', pillar: 'Institutional Intelligence',
    stage: 'Prototype', headline: 'Give each obligation an owner.',
    summary: 'Follow a requirement from the source text to a named owner and the evidence a reviewer needs to check it.',
    maturity: 'The prototype uses synthetic examples. Regulatory interpretation stays with your advisers.',
    steps: [
      ['Obligation', 'Identify a clause, the relevant deadline and the source version.'],
      ['Owner', 'Assign a responsible person and describe what would demonstrate completion.'],
      ['Evidence', 'A reviewer compares the supporting record with the original clause and identifies any gaps.'],
    ], cases: []
  },
  atlas: {
    id: 'atlas', name: 'Atlas Agent', short: 'Atlas', pillar: 'Institutional Intelligence',
    stage: 'Research', headline: 'Which trade leads deserve a closer look?',
    summary: 'Explore how analysts could check the source, timing and relevance of a trade signal before investing time in outreach.',
    maturity: 'An exploratory research project. No automated outreach or commercial screening service.',
    steps: [
      ['Source', 'Locate the original notice and record its publisher and date.'],
      ['Qualify', 'Check that the opportunity is current and that a second source supports the interpretation.'],
      ['Decide', 'An analyst assesses the gaps and chooses whether to investigate further.'],
    ], cases: []
  },
  axiora: {
    id: 'axiora', name: 'Axiora AI', short: 'Axiora AI', pillar: 'Frontier Research',
    stage: 'Research', headline: 'Can a system adapt without forgetting?',
    summary: 'Study how a small learning system responds to new examples while retaining what it learned on earlier tasks.',
    maturity: 'Small-system experiments are exploratory. General model performance remains unproven.',
    steps: [
      ['Baseline', 'Measure performance on a fixed set of tasks before introducing new examples.'],
      ['Adapt', 'Change one part of the input distribution while holding the evaluation method fixed.'],
      ['Retest', 'Compare performance on both the new tasks and the original set. Report losses as well as gains.'],
    ], cases: []
  },
  'frontier-research': {
    id: 'frontier-research', name: 'Frontier Research', short: 'Frontier Research', pillar: 'Frontier Research',
    stage: 'Research', headline: 'Will a prediction hold up over time?',
    summary: 'Work with us to test how prediction and decision methods behave when the conditions around them change.',
    maturity: 'A research programme open to scientific collaboration. No deployment or performance result is implied.',
    steps: [
      ['Question', 'Choose a decision and define the cost of a wrong answer.'],
      ['Method', 'Use earlier observations to make a prediction, keeping later observations out of training.'],
      ['Evaluation', 'Compare against a simple baseline on the later period and repeat with a different time window.'],
    ], cases: []
  }
} as const;

export const stories = {
  'hungry-guru': {
    name: 'Hungry Guru', sector: 'Direct commerce', stage: 'Public storefront · live',
    headline: 'One product, three ways to stock up.',
    summary: 'Shoppers can compare packs of 3, 6 or 24 before deciding how much to buy.',
    evidence: 'Hungry Guru operates its own live storefront. The storefront runs independently of the shared Commerce platform.',
    steps: [
      ['Compare packs', 'The featured 24-pack shows two boxes of 12. Smaller quantities remain available.'],
      ['Make a choice', 'A shopper can switch packs before adding anything to the cart.'],
      ['Check the cart', 'The shopper reviews the chosen pack and quantity before continuing to checkout.'],
    ],
    products: ['commerce'], url: 'https://hungry-guru.com/'
  },
  '3l-dubai': {
    name: '3L Dubai', sector: 'Bakery & food commerce', stage: 'Independent website · live',
    headline: 'A cake order starts with the right options.',
    summary: 'A bakery shopper can explore the range, select a cake and check the chosen variant before ordering.',
    evidence: '3L Dubai runs an independent live website. This project is separate from the shared Commerce platform.',
    steps: [
      ['Find a cake', 'Browse the bakery by category and open a product to see the options available for it.'],
      ['Choose a flavour and size', 'For a tres leches cake, check the available sizes for the chosen flavour before adding it to the cart.'],
      ['Review the order', 'Check the flavour, size and quantity together. If a size is unavailable, return to the other options.'],
    ],
    products: ['commerce'], url: null
  },
  'golos-italia': {
    name: 'Golos Italia', sector: 'Restaurant & hospitality', stage: 'Private beta / designated pilot',
    headline: 'One restaurant order, three perspectives.',
    summary: 'Follow a sample order from a guest choosing a dish to the cashier checking it and a manager reviewing stock.',
    evidence: 'The hosted private storefront beta uses synthetic data. Teams are checking whether the cashier and operations pilots are ready for use at the restaurant. Merchant activation and live integration are pending.',
    steps: [
      ['Guest', 'In the private Commerce beta, a test guest selects a menu item and reviews a rehearsal order.'],
      ['Cashier', 'In DEMO-01 a guest switches from salad to fries. The cashier flags the change for the next shift.'],
      ['Manager', 'In DEMO-01 two orders need the last portion of fries. The manager checks alternatives with the kitchen.'],
    ],
    products: ['commerce', 'hyper-pos', 'cornerops'], url: null
  }
} as const;

export type ProductId = keyof typeof products;
export type StoryId = keyof typeof stories;
export const caseCopy: Partial<Record<ProductId, Partial<Record<StoryId, {stage:string; summary:string}>>>> = {
  commerce: {'golos-italia': {stage:'Hosted private beta', summary:'Test shoppers explore a restaurant menu and rehearse orders with synthetic data.'}},
  'hyper-pos': {'golos-italia': {stage:'Designated POS pilot · qualification', summary:'How should a cashier confirm a change and pass an open order to the next shift?'}},
  cornerops: {'golos-italia': {stage:'Designated operations pilot · qualification', summary:'Which orders need a stock check, and who should decide what to replenish?'}}
};

// Concrete examples complement the workflow controls without implying deployments or results.
export const examples = {
  council: ['Review a policy exception.', [
    ['What changed?', 'A team requests a shorter review period for an urgent purchase. The reviewer needs both the original policy and the proposed exception.'],
    ['Who decides?', 'The budget owner can explain the urgency. The person authorised to grant an exception must make the decision.'],
    ['What remains?', 'A later reviewer should be able to find the approved scope, expiry date and reason without searching a message thread.'],
  ]],
  roketh: ['Check a delivery promise.', [
    ['The input', 'A customer asks when a parcel will arrive. The carrier record confirms dispatch and gives no arrival date.'],
    ['The failure', 'A draft promises delivery tomorrow. A reviewer should be able to see that the date has no support in the record.'],
    ['The correction', 'Keep the confirmed dispatch information. Ask the delivery team for an estimate before promising a date.'],
  ]],
  regtech: ['Prepare for a renewal review.', [
    ['The requirement', 'Suppose an internal policy calls for supplier reviews before renewal. Identify the version that applies to this contract.'],
    ['The handoff', 'The procurement lead gathers the review record and checks that it refers to the right supplier and period.'],
    ['The gap', 'An unsigned checklist leaves a question open. Ask for the missing approval before marking the review complete.'],
  ]],
  atlas: ['A tender appears twice.', [
    ['Study set', 'Pair original tender notices with later listings that repeat or amend them. Keep publisher and date visible.'],
    ['Comparison', 'Ask analysts to assess the same leads with and without the publication history. Include an expired notice.'],
    ['What to measure', 'Count stale leads advanced for review and valid opportunities missed. Inspect disagreements with the analysts.'],
  ]],
  axiora: ['A new vocabulary arrives.', [
    ['Study set', 'Teach a small classifier to sort requests by topic. Introduce new terms for some of the same topics.'],
    ['Comparison', 'Keep a separate set of old and new phrases for evaluation. Compare the adapted model with a frozen copy.'],
    ['What to measure', 'Report errors on each vocabulary separately. A combined score could hide a loss on older phrases.'],
  ]],
  'frontier-research': ['Demand shifts between seasons.', [
    ['Study set', 'Generate a synthetic demand series with a change in seasonality. Reserve the final period for evaluation.'],
    ['Comparison', 'Compare a forecast with the simple choice of repeating last week’s demand. Move the cut-off forward and repeat.'],
    ['What to measure', 'Record excess stock and shortages separately. Ask which error would cost a team more under each condition.'],
  ]],
} as const;

export const searchEntries = [
  ...Object.values(products).map(p => ({name: p.name, detail: p.summary, url: '/products/' + p.id})),
  ...Object.entries(stories).map(([slug, s]) => ({name: s.name, detail: s.summary, url: '/customer-stories/' + slug})),
  {name:'Intelligent Commerce', detail:'Help shoppers choose and order.', url:'/solutions#commerce'},
  {name:'Business Operations', detail:'Coordinate stock, people and orders.', url:'/solutions#operations'},
  {name:'Enterprise AI Solutions', detail:'Bring evidence into a decision.', url:'/solutions#enterprise'},
  {name:'Research', detail:'Explore methods and scientific collaboration.', url:'/research'},
  {name:'AI Infrastructure', detail:'Review how an AI task is evaluated.', url:'/ai-infrastructure'},
  {name:'Institutions', detail:'Follow a document through approval.', url:'/solutions/institutions'},
  {name:'Trust & Security', detail:'Privacy and data requests.', url:'/trust'}
];

export const introductions = {
  solutions: ['Solutions','What does your team need to do?','Choose the task that matters today. See what changes for the people doing the work.'],
  industries: ['Industries','Where does the work slow down?','Start with a familiar decision in retail, hospitality, public administration or trade.'],
  stories: ['Customer stories','How an order takes shape.','Compare two live shopping experiences with a private restaurant pilot. Follow the choices a customer makes and the details a team needs.'],
  institutions: ['Institutional solutions','From a document to a decision.','Give each request a responsible owner, a review step and a record of the evidence behind the decision.'],
  technology: ['AI infrastructure','What can your team trust an AI to do?','Choose a task, define the information it can use and decide when a person needs to step in.'],
  research: ['Research','Questions we can test together.','How does a system respond to change? We study the limits of prediction, adaptation and evidence in the decisions teams make.'],
  company: ['Company','Born in the UAE. Built for the world.','CornerTech AI designs software for the people taking orders, running operations and reviewing decisions. Our work brings product engineering and applied AI research together.'],
  trust: ['Trust & security','Know where your data goes.','Before a project begins, agree what information is needed, who can see it and which decisions need approval.'],
} as const;
