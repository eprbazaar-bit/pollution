export type KnowledgeCategory =
  | 'Consents & Approvals'
  | 'Water & Wastewater'
  | 'Air & Emissions'
  | 'Waste & EPR'
  | 'Compliance Reporting';

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  'Consents & Approvals',
  'Water & Wastewater',
  'Air & Emissions',
  'Waste & EPR',
  'Compliance Reporting',
];

export interface KnowledgeArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface KnowledgeArticle {
  slug: string;
  category: KnowledgeCategory;
  title: string;
  summary: string;
  updatedLabel: string;
  readingTime: string;
  authorityContext: string;
  relatedServiceSlug: string;
  keyTakeaways: string[];
  sections: KnowledgeArticleSection[];
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    slug: 'cte-vs-cto-guide',
    category: 'Consents & Approvals',
    title: 'CTE vs CTO in India: When Each Pollution Control Consent Applies',
    summary:
      'Plain-language breakdown of Consent to Establish (CTE) and Consent to Operate (CTO), renewal timing, and state portal differences.',
    updatedLabel: 'Updated Dec 2026',
    readingTime: '6 min read',
    authorityContext: 'SPCB / PCC / WBPCB',
    relatedServiceSlug: 'spcb-cte-cto-consent',
    keyTakeaways: [
      'CTE is mandatory before construction or machinery installation begins.',
      'CTO is mandatory before starting commercial production or discharging effluents/emissions.',
      'White category units typically follow intimation rules rather than full consent orders.',
    ],
    sections: [
      {
        heading: 'Core Legal Difference',
        paragraphs: [
          'Under the Water (Prevention and Control of Pollution) Act, 1974 and Air (Prevention and Control of Pollution) Act, 1981, both CTE and CTO are issued by the respective State Pollution Control Board (SPCB) or Union Territory Pollution Control Committee (PCC)—not by CPCB.',
        ],
        table: {
          caption: 'Comparison of CTE and CTO consents',
          headers: ['Aspect', 'Consent to Establish (CTE)', 'Consent to Operate (CTO)'],
          rows: [
            ['Timing', 'Prior to construction / installation', 'Prior to commissioning / commercial run'],
            ['Focus', 'Siting, layout, design capacity & proposed controls', 'Installed equipment, lab tests & actual operations'],
            ['Renewal', 'Valid during construction window', 'Periodic renewal based on category'],
          ],
        },
      },
    ],
  },
  {
    slug: 'red-orange-green-white-categories',
    category: 'Consents & Approvals',
    title: 'Red, Orange, Green & White Industrial Categories Explained',
    summary:
      'How CPCB’s Pollution Index (PI) categorisation shapes consent validity, inspection frequency, and environmental control duties.',
    updatedLabel: 'Updated Dec 2026',
    readingTime: '5 min read',
    authorityContext: 'CPCB / SPCB',
    relatedServiceSlug: 'spcb-cte-cto-consent',
    keyTakeaways: [
      'Categorisation is driven by CPCB’s harmonised Pollution Index score.',
      'Red industries carry the highest pollution potential and strictest oversight.',
      'Verify latest sector revisions directly with CPCB and your state SPCB.',
    ],
    sections: [
      {
        heading: 'Overview of the Four Categories',
        paragraphs: [
          'CPCB classifies industrial sectors on a 0–100 Pollution Index scale evaluating air, water, and hazardous waste impact. SPCBs use these categories to calibrate consent duration, monitoring conditions, and inspection priority.',
        ],
        table: {
          caption: 'CPCB Industrial Categories Overview',
          headers: ['Category', 'Pollution Index Range', 'Typical Consent Approach'],
          rows: [
            ['Red', '60 and above', 'Strictest scrutiny, full CTE/CTO, frequent monitoring'],
            ['Orange', '41 to 59', 'Mandatory CTE/CTO, sector controls & periodic testing'],
            ['Green', '21 to 40', 'Streamlined CTE/CTO with longer validity in many states'],
            ['White', 'Up to 20', 'Non-polluting; intimation replaces routine consent'],
          ],
        },
      },
    ],
  },
  {
    slug: 'etp-vs-stp-guide',
    category: 'Water & Wastewater',
    title: 'ETP vs STP vs ZLD: Choosing the Right Wastewater Treatment System',
    summary:
      'Practical engineering differences between Effluent Treatment Plants, Sewage Treatment Plants, and Zero Liquid Discharge systems.',
    updatedLabel: 'Updated Dec 2026',
    readingTime: '7 min read',
    authorityContext: 'EP Rules Schedule VI / CPCB',
    relatedServiceSlug: 'etp-stp-engineering',
    keyTakeaways: [
      'ETPs treat chemical/process wastewater with variable COD, TDS, or heavy metals.',
      'STPs treat domestic/sanitary sewage from offices, apartments, hospitals, and hotels.',
      'ZLD adds RO/MEE/crystalliser stages where zero effluent discharge is mandated.',
    ],
    sections: [
      {
        heading: 'Matching Treatment to Waste Stream',
        paragraphs: [
          'Mixing process wastewater directly into a biological STP frequently disrupts microbial treatment. Industrial sites normally segregate domestic sewage from process effluent prior to treatment and reuse.',
        ],
      },
    ],
  },
  {
    slug: 'epr-rules-india-overview',
    category: 'Waste & EPR',
    title: 'EPR Rules in India: Plastic, E-Waste, Battery, Tyre & Used Oil',
    summary:
      'Why each Extended Producer Responsibility framework in India carries distinct portals, targets, and reporting obligations.',
    updatedLabel: 'Updated Dec 2026',
    readingTime: '8 min read',
    authorityContext: 'CPCB Common EPR Portal',
    relatedServiceSlug: 'epr-compliance-registration',
    keyTakeaways: [
      'CPCB operates the Unified Common EPR Portal (epr.cpcb.gov.in) alongside stream modules.',
      'Not all waste streams have identical EPR rules—and pure glass/paper lack standalone central EPR portals.',
      'Recyclers must hold valid state SPCB/PCC CTO and authorisations to issue valid certificates.',
    ],
    sections: [
      {
        heading: 'Avoid One-Size-Fits-All Assumptions',
        paragraphs: [
          'Plastic Packaging, E-Waste (EEE), Battery Waste, Waste Tyres, Used Oil, and expanding Non-Ferrous Metal Scrap frameworks each operate under separate statutory rules, calculation units, and phase-in schedules.',
        ],
      },
    ],
  },
  {
    slug: 'form-v-environmental-statement',
    category: 'Compliance Reporting',
    title: 'Form V Environmental Statement: Annual Filing Essentials',
    summary:
      'What Rule 14 of the Environment (Protection) Rules requires consented units to report annually regarding water, raw materials, and waste.',
    updatedLabel: 'Updated Dec 2026',
    readingTime: '5 min read',
    authorityContext: 'EP Rules, 1986 — Rule 14',
    relatedServiceSlug: 'environmental-monitoring-testing',
    keyTakeaways: [
      'Applies to entities holding consent under the Water or Air Acts.',
      'Covers the previous financial year (April–March) resource consumption and pollution load.',
      'Ensure numbers reconcile with Form 4, production logs, and lab reports.',
    ],
    sections: [
      {
        heading: 'Core Sections of Form V',
        paragraphs: [
          'Form V compares previous and current financial year production, water intake, raw material usage, effluent/air discharge characteristics, hazardous and solid waste generation, and pollution-control investments.',
        ],
      },
    ],
  },
  {
    slug: 'stack-ambient-air-monitoring',
    category: 'Air & Emissions',
    title: 'Stack Emission vs Ambient Air Monitoring: What Consent Orders Specify',
    summary:
      'Key distinctions between source-level chimney monitoring and surrounding ambient air quality verification under Indian standards.',
    updatedLabel: 'Updated Dec 2026',
    readingTime: '5 min read',
    authorityContext: 'NAAQS / Air Act, 1981',
    relatedServiceSlug: 'air-pollution-control',
    keyTakeaways: [
      'Stack monitoring measures pollutants directly inside a boiler, furnace, or DG exhaust flue.',
      'Ambient air monitoring evaluates PM10, PM2.5, SO2, and NO2 at site boundaries.',
      'Verify sampling port, platform safety, and accredited laboratory status ahead of audits.',
    ],
    sections: [
      {
        heading: 'Reading Your Consent Monitoring Matrix',
        paragraphs: [
          'SPCB consent orders typically specify exact sampling locations, frequency, and parameter thresholds. Keeping calibrated instrumentation and consistent test logs prevents last-minute delays during CTO renewal.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): KnowledgeArticle | undefined {
  return KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
}
