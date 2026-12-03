/* =========================
   SITE CONTENT
   Keep contact details in sync with the markup in index.html.
========================= */

const CONTACT = {
  email: "sujalmulmi7@gmail.com",
  phone: "+977 9749871057",
  location: "Nakhipot, Lalitpur, Nepal"
};

const ACCA_PAPERS = [
  { code: "BT", title: "Business and Technology", level: "Applied Knowledge", detail: "Organisational structure, governance, ethics, stakeholder management, and the external business environment." },
  { code: "MA", title: "Management Accounting", level: "Applied Knowledge", detail: "Cost classification, absorption and marginal costing, budgeting, standard costing, and variance analysis." },
  { code: "FA", title: "Financial Accounting", level: "Applied Knowledge", detail: "Double-entry bookkeeping, trial balances, reconciliations, and preparation of financial statements." },
  { code: "LW", title: "Corporate and Business Law", level: "Applied Skills", detail: "Contract and agency law, company formation and management, insolvency, and corporate governance." },
  { code: "PM", title: "Performance Management", level: "Applied Skills", detail: "Activity-based costing, target costing, limiting factors, performance measurement, and divisional KPIs." },
  { code: "TX", title: "Taxation", level: "Applied Skills", detail: "Income tax and corporation tax computations, capital allowances, VAT, and capital gains tax." },
  { code: "FR", title: "Financial Reporting", level: "Applied Skills", detail: "IFRS financial statements, consolidation, revenue (IFRS 15), leases (IFRS 16), and property, plant and equipment (IAS 16)." },
  { code: "AA", title: "Audit and Assurance", level: "Applied Skills", detail: "Audit planning and risk assessment, internal controls, audit evidence, and ISA-based procedures." },
  { code: "FM", title: "Financial Management", level: "Applied Skills", detail: "Investment appraisal (NPV and IRR), cost of capital and WACC, working capital, and business finance." },
  { code: "SBL", title: "Strategic Business Leader", level: "Strategic Professional", detail: "Integrated case study covering strategy, risk, governance, ethics, and financial leadership." },
  { code: "SBR", title: "Strategic Business Reporting", level: "Strategic Professional", detail: "Advanced IFRS application, group reporting, and stakeholder-focused corporate reporting." },
  { code: "AFM", title: "Advanced Financial Management", level: "Strategic Professional", detail: "Advanced investment appraisal, corporate valuation, risk management, and treasury decisions." },
  { code: "AAA", title: "Advanced Audit and Assurance", level: "Strategic Professional", detail: "Advanced audit planning, group audits, professional ethics, and reporting under ISAs." }
];

const PROJECTS = [
  {
    tag: "01 / Market notes",
    title: "A small market map",
    desc: "I mapped a consumer-service idea in Nepal: who it might serve, what it replaces, and which assumptions were doing the heavy lifting. Less about a perfect answer, more about asking better questions before spending real time on it.",
    metrics: [
      { label: "Segments", val: "3", width: "70%" },
      { label: "Competitors", val: "8", width: "88%" },
      { label: "Conversations", val: "15", width: "100%" }
    ],
    outcome: "What I kept: a way to look at an idea without falling in love with the first version of it."
  },
  {
    tag: "02 / Unit economics",
    title: "Break-even, honestly",
    desc: "A pricing and cost exercise for a small service venture. The useful part was not the forecast. It was seeing how quickly the story changes when acquisition cost, volume, or price moves by a little.",
    metrics: [
      { label: "Cost drivers", val: "6", width: "72%" },
      { label: "Pricing cases", val: "3", width: "78%" },
      { label: "Break-even", val: "Done", width: "100%" }
    ],
    outcome: "What I kept: pricing is a strategic choice, not a number borrowed from a competitor."
  },
  {
    tag: "03 / Cash flow",
    title: "Twelve months of cash",
    desc: "A monthly cash-flow model for an early-stage venture, with base, cautious, and optimistic cases. Built around one uncomfortable question: what runs out first, and what would actually change that?",
    metrics: [
      { label: "Horizon", val: "12 mo", width: "100%" },
      { label: "Scenarios", val: "3", width: "72%" },
      { label: "Sensitivity drivers", val: "5", width: "84%" }
    ],
    outcome: "What I kept: runway and working capital deserve the same attention as revenue."
  }
];
