import { buildDeptItem, type DepartmentServiceItem } from './eprWasteTypes';

const SEEDS: [string, string, string, string][] = [
  ['registration-assistance', 'Registration Assistance', 'EPR Registration Assistance', 'End-to-end documentation and filing support for eligible PIBOs, producers, importers, brand owners, and recyclers on CPCB portals.'],
  ['eligibility-guidance', 'Eligibility Guidance', 'EPR Eligibility & Applicability Assessment', 'Verify which EPR rules apply to your SKU, packaging, equipment, battery, tyre, or lubricant portfolio—without over-registering.'],
  ['documentation', 'Documentation', 'EPR Documentation & Data Preparation', 'Structured compilation of GST/import weights, packaging categories, material balances, and signatory annexures.'],
  ['target-assessment', 'Target Assessment', 'EPR Target Calculation & Assessment', 'Stream-specific calculation of annual recycling, collection, and reuse obligations based on verified statutory formulas.'],
  ['annual-return-assistance', 'Annual Return Assistance', 'EPR Annual Return Filing Assistance', 'Reconciliation of procurement, sales, imports, and EPR certificates for accurate annual portal submissions.'],
  ['quarterly-reporting', 'Quarterly Reporting', 'Applicable EPR Quarterly Reporting', 'Periodic quantitative tracking and submission readiness for EPR categories requiring quarterly disclosures.'],
  ['certificate-recycling-documentation', 'Certificates & Recycling Docs', 'EPR Certificate & Recycling Documentation', 'Verification of valid recycler CTOs, certificate quantities, tax invoices, and audit trails prior to settlement.'],
  ['portal-assistance', 'Portal Assistance', 'CPCB EPR Portal Navigation Assistance', 'Technical guidance for Common EPR SSO (epr.cpcb.gov.in), module mapping, uploads, and scrutiny query resolution.'],
  ['renewal-and-amendment', 'Renewal & Amendment', 'EPR Renewal & Registration Amendments', 'Updating entity details, authorised signatories, product additions, or plant capacities on active EPR registrations.'],
  ['recycler-processor-compliance', 'Recycler & Processor Compliance', 'EPR Recycler & Waste Processor Compliance', 'Aligning state SPCB CTOs, mass-balance logs, and CPCB recycler portal filings to generate valid EPR credits.'],
  ['pibo-compliance', 'PIBO Compliance', 'Producer, Importer & Brand Owner (PIBO) Compliance', 'Consolidated compliance roadmap distinguishing producer, importer, and brand-owner duties across active EPR streams.'],
];

export const EPR_CONSULTANCY_ITEMS: DepartmentServiceItem[] = SEEDS.map(([slug, shortTitle, title, summary], idx) =>
  buildDeptItem({
    group: 'epr-consultancy',
    parentPillarId: 'epr-services',
    prefix: '/epr-services/consultancy',
    slug,
    number: String(idx + 1).padStart(2, '0'),
    shortTitle,
    title,
    classification: 'Cross-Stream Consultancy',
    classificationNote: 'Applicable rules differ by material stream (Plastic, E-Waste, Battery, Tyre, Used Oil, Non-Ferrous Metals). Not all categories share identical portals or targets.',
    summary,
    applicableLaw: 'PWM Rules, 2016 (amended) · E-Waste Rules, 2022 · BWM Rules, 2022 · HOWM EPR Amendments',
    regulatoryAuthority: 'CPCB (Centralised EPR Portals) & Concerned SPCB/PCC (where specified)',
    whoNeedsIt: ['Brand owners & FMCG firms', 'Manufacturers & producers', 'Importers & e-commerce sellers', 'Authorised recyclers & waste processors'],
    enquiryDefaultService: 'EPR Compliance & Registration',
    relatedServices: [
      { to: '/epr-services/plastic-epr', label: 'Plastic Packaging EPR', category: 'EPR' },
      { to: '/epr-services/e-waste-epr', label: 'E-Waste EPR', category: 'EPR' },
      { to: '/cpcb-spcb-wbpcb/cpcb', label: 'CPCB & EPR Portals', category: 'Directory' },
    ],
  })
);
