import type { MediaKey } from '../lib/media';

export type ServiceCategory =
  | 'Approvals & Consents'
  | 'Water & Wastewater'
  | 'Air & Noise Control'
  | 'Waste & EPR'
  | 'Monitoring & Audits';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Approvals & Consents',
  'Water & Wastewater',
  'Air & Noise Control',
  'Waste & EPR',
  'Monitoring & Audits',
];

export interface ServiceItem {
  slug: string;
  number: string;
  category: ServiceCategory;
  shortTitle: string;
  title: string;
  summary: string;
  description: string;
  mediaKey: MediaKey;
  deliverables: string[];
  processSteps: { title: string; detail: string }[];
  typicalDocuments: string[];
  regulatoryFramework: string[];
  whoNeedsThis: string;
  enquiryDefaultService: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'spcb-cte-cto-consent',
    number: '01',
    category: 'Approvals & Consents',
    shortTitle: 'SPCB / PCC CTE & CTO',
    title: 'SPCB / PCC Consent to Establish (CTE) & Operate (CTO)',
    summary:
      'End-to-end documentation, process balance, and portal filing support for Red, Orange, and Green category consents across Indian SPCBs and PCCs.',
    description:
      'Under the Water Act, 1974 and Air Act, 1981, industrial, commercial, and healthcare units must secure Consent to Establish (CTE) prior to construction and Consent to Operate (CTO) before starting operations. We prepare technically defensible application dossiers aligned with state OCMMS and single-window portals such as Silpa Sathi, XGN, EC-MPCB, and Nivesh Mitra.',
    mediaKey: 'fieldEngineers',
    deliverables: [
      'Industrial sector Red/Orange/Green/White categorisation review',
      'Material, water, wastewater, and emission balance preparation',
      'Portal dossier compilation and drawing verification',
      'Clarification query response and renewal tracking',
    ],
    processSteps: [
      { title: 'Applicability & Zoning Check', detail: 'Confirm industrial category, siting norms, and issuing SPCB/PCC portal.' },
      { title: 'Technical Balance Sheets', detail: 'Compile raw materials, fuel, water demand, and discharge estimates.' },
      { title: 'Online Portal Filing', detail: 'Submit complete CTE/CTO forms with supporting engineering annexures.' },
      { title: 'Scrutiny Follow-Up', detail: 'Support responses to board inspection queries and consent conditions.' },
    ],
    typicalDocuments: [
      'Land deed, lease agreement, or MIDC/GIDC/WBIDC allotment letter',
      'Site layout, plant machinery list, and process flow diagram',
      'CA-certified Gross Fixed Asset (GFA) / capital investment statement',
      'Previous consent copy & lab test reports (for renewals)',
    ],
    regulatoryFramework: [
      'Water (Prevention and Control of Pollution) Act, 1974',
      'Air (Prevention and Control of Pollution) Act, 1981',
      'CPCB Harmonised Red/Orange/Green/White Classification',
    ],
    whoNeedsThis:
      'New manufacturing units, expanding factories, hospitals, hotels, commercial complexes, warehouses, and DG-set-equipped facilities across India.',
    enquiryDefaultService: 'SPCB / PCC Consent (CTE & CTO)',
  },
  {
    slug: 'etp-stp-engineering',
    number: '02',
    category: 'Water & Wastewater',
    shortTitle: 'ETP, STP & ZLD Engineering',
    title: 'ETP, STP & Zero Liquid Discharge (ZLD) Engineering Advisory',
    summary:
      'Process design, hydraulic sizing, retrofit evaluation, and discharge-standard alignment for industrial effluent and domestic sewage treatment plants.',
    description:
      'Effective wastewater engineering ensures treated effluent meets SPCB/CPCB discharge limits for surface water, sewer, land irrigation, or closed-loop ZLD reuse. We assist facilities with conceptual design, MBBR/SBR/MBR technology comparison, troubleshooting underperforming plants, and flow-metering compliance.',
    mediaKey: 'heroWaterTreatment',
    deliverables: [
      'Raw effluent/sewage characterisation and hydraulic sizing',
      'Process flow diagram (PFD) and mass balance',
      'Retrofit & chemical dosing optimisation recommendations',
      'Sludge handling and treated water reuse plan',
    ],
    processSteps: [
      { title: 'Influent Characterization', detail: 'Assess pH, BOD, COD, TSS, oil & grease, TDS, and heavy metals.' },
      { title: 'Process Selection', detail: 'Evaluate physio-chemical, biological (MBBR/SBR/MBR), and tertiary stages.' },
      { title: 'Engineering Sizing', detail: 'Define tank volumes, blower/pump duties, and instrumentation.' },
      { title: 'Commissioning Review', detail: 'Verify outlet lab compliance against consent discharge standards.' },
    ],
    typicalDocuments: [
      'Daily water consumption & wastewater generation breakup',
      'Existing lab inlet/outlet test reports (if retrofitting)',
      'Site footprint and elevation drawings',
    ],
    regulatoryFramework: [
      'Environment (Protection) Rules, 1986 — Schedule VI',
      'CPCB Sector-Specific Effluent Discharge Norms',
    ],
    whoNeedsThis:
      'Pharmaceuticals, textiles, food processing, chemicals, hotels, IT parks, apartments, hospitals, and engineering units.',
    enquiryDefaultService: 'ETP / STP / ZLD Engineering',
  },
  {
    slug: 'air-pollution-control',
    number: '03',
    category: 'Air & Noise Control',
    shortTitle: 'Air & Stack Emission Control',
    title: 'Air Pollution Control Systems & Stack Emission Advisory',
    summary:
      'Selection and compliance review for cyclones, bag filters, wet scrubbers, chimney heights, DG acoustic enclosures, and clean-fuel transitions.',
    description:
      'Industrial boilers, furnaces, process reactors, and DG sets must meet particulate and gaseous emission limits under the Air Act, 1981. We evaluate emission sources, guide APCD sizing and sampling-port readiness, and help units align with regional clean-fuel rules (including NCR/CAQM and KMA directions).',
    mediaKey: 'airEmissions',
    deliverables: [
      'Emission inventory and stack-height adequacy check',
      'APCD selection review (bag filter, scrubber, cyclone, ESP)',
      'DG set emission & acoustic enclosure compliance check',
      'Fuel-switch documentation for consent amendments',
    ],
    processSteps: [
      { title: 'Source Inventory', detail: 'Catalog boilers, furnaces, process vents, and DG sets with fuel data.' },
      { title: 'Emission Review', detail: 'Compare stack test results against NAAQS and sector limits.' },
      { title: 'Control Upgrade Spec', detail: 'Specify dust collection, scrubbing, or cleaner fuel options.' },
      { title: 'Verification Testing', detail: 'Coordinate post-retrofit stack monitoring documentation.' },
    ],
    typicalDocuments: [
      'Boiler/furnace capacity, fuel type, and consumption records',
      'Existing chimney drawing and APCD specifications',
      'Recent stack monitoring reports',
    ],
    regulatoryFramework: [
      'Air (Prevention and Control of Pollution) Act, 1981',
      'National Ambient Air Quality Standards (NAAQS), 2009',
    ],
    whoNeedsThis:
      'Foundries, rolling mills, chemical units, food processors, cement plants, power/boiler users, and commercial buildings.',
    enquiryDefaultService: 'Air Pollution Control & Stack Monitoring',
  },
  {
    slug: 'hazardous-waste-compliance',
    number: '04',
    category: 'Waste & EPR',
    shortTitle: 'Hazardous & Industrial Waste',
    title: 'Hazardous Waste Authorisation & Manifest Compliance',
    summary:
      'Form 1 authorisation, TSDF/co-processing tie-up guidance, safe storage design, Form 10 manifests, and annual Form 4 return preparation.',
    description:
      'Units generating Schedule I/II/III hazardous wastes must comply with the Hazardous and Other Wastes (Management and Transboundary Movement) Rules, 2016. We assist with waste classification, covered secondary-containment storage layout, TSDF/authorised recycler alignment, and accurate annual reporting.',
    mediaKey: 'wasteRecycling',
    deliverables: [
      'Waste stream classification under HOWM Rules Schedules I–III',
      'Form 1 authorisation dossier for SPCB/PCC filing',
      'Storage room, labelling, and Form 3 register templates',
      'Annual Form 4 return and manifest reconciliation',
    ],
    processSteps: [
      { title: 'Waste Audit', detail: 'Identify process sludges, spent solvents, used oil, and empty drums.' },
      { title: 'Authorisation Filing', detail: 'Submit Form 1 with valid TSDF or authorised recycler agreement.' },
      { title: 'Operational Tracking', detail: 'Establish Form 3 daily logs and Form 10 manifest trails.' },
      { title: 'Annual Return', detail: 'Reconcile generation and disposal figures for Form 4.' },
    ],
    typicalDocuments: [
      'Manufacturing process & raw material sheet',
      'Valid TSDF / CHWIF / authorised recycler agreement',
      'Copy of valid CTO and previous authorisation',
    ],
    regulatoryFramework: [
      'Hazardous and Other Wastes (Management and Transboundary Movement) Rules, 2016',
      'CPCB Rule 9 Utilisation / Co-Processing SOPs',
    ],
    whoNeedsThis:
      'Chemical plants, pharma units, electroplating, automotive workshops, engineering industries, and refineries.',
    enquiryDefaultService: 'Hazardous & Bio-Medical Waste',
  },
  {
    slug: 'epr-compliance-registration',
    number: '05',
    category: 'Waste & EPR',
    shortTitle: 'EPR Compliance & Portals',
    title: 'Extended Producer Responsibility (EPR) Registration & Returns',
    summary:
      'Structured support for Plastic Packaging, E-Waste, Battery, Waste Tyre, Used Oil, and expanding Non-Ferrous Metal EPR portals.',
    description:
      'CPCB administers digital EPR portals with distinct rules, metrics, and timelines across categories. We help producers, importers, brand owners (PIBOs), and recyclers verify applicability, compile SKU/weight data, register on the correct CPCB module, reconcile certificates, and file annual/quarterly returns accurately.',
    mediaKey: 'wasteRecycling',
    deliverables: [
      'Stream-specific EPR eligibility and target calculation',
      'CPCB portal registration documentation (epr.cpcb.gov.in)',
      'Certificate and recycler-document reconciliation',
      'Annual return and amendment filing assistance',
    ],
    processSteps: [
      { title: 'Eligibility Mapping', detail: 'Confirm which EPR rule(s) apply—never assuming identical obligations.' },
      { title: 'Data Compilation', detail: 'Compile sales, import, packaging category, and recycling quantities.' },
      { title: 'Portal Submission', detail: 'Prepare uploads for CPCB Common EPR or stream-specific portals.' },
      { title: 'Return Reconciliation', detail: 'Audit credits, invoices, and annual statutory filings.' },
    ],
    typicalDocuments: [
      'GST certificate, PAN, CIN, and authorised signatory ID',
      'Import/sales/packaging weight data (Category-wise)',
      'Valid CTO & authorisation (for recyclers/PWPs)',
    ],
    regulatoryFramework: [
      'Plastic Waste Management Rules, 2016 (as amended)',
      'E-Waste (Management) Rules, 2022',
      'Battery Waste Management Rules, 2022',
      'HOWM Amendments (Waste Tyre, Used Oil, Non-Ferrous Metals)',
    ],
    whoNeedsThis:
      'FMCG brands, e-commerce sellers, electronics/appliance importers, battery/tyre makers, and authorised recyclers.',
    enquiryDefaultService: 'EPR Compliance & Registration',
  },
  {
    slug: 'environmental-monitoring-testing',
    number: '06',
    category: 'Monitoring & Audits',
    shortTitle: 'Testing, Audits & Form V',
    title: 'Environmental Monitoring, Testing Coordination & Form V Audits',
    summary:
      'Coordinated water, wastewater, stack, ambient air, and noise monitoring alongside Form V Environmental Statements and compliance audits.',
    description:
      'Accurate analytical data underpins CTO renewals, Form V statements, and internal ESG governance. We coordinate sampling plans with accredited laboratories, interpret test reports against notified SPCB/CPCB standards, and compile annual Environmental Statements (Form V).',
    mediaKey: 'labTesting',
    deliverables: [
      'Monitoring schedule mapped to CTO conditions',
      'Sampling coordination (water, effluent, air, stack, noise)',
      'Trend analysis & exceedance corrective action brief',
      'Annual Environmental Statement (Form V) compilation',
    ],
    processSteps: [
      { title: 'Condition Mapping', detail: 'Extract testing frequency and parameters from active CTO.' },
      { title: 'Sampling Plan', detail: 'Schedule representative grab/composite and stack measurements.' },
      { title: 'Report Review', detail: 'Check analytical results against EP Rules & NAAQS norms.' },
      { title: 'Statutory Filing', detail: 'Compile Form V and compliance returns for board submission.' },
    ],
    typicalDocuments: [
      'Active CTO/CCA copy with monitoring conditions',
      'Previous test reports and Form V filing copy',
      'Water, fuel, raw material, and waste annual totals',
    ],
    regulatoryFramework: [
      'Environment (Protection) Rules, 1986 — Rule 14 (Form V)',
      'National Ambient Air Quality Standards (NAAQS)',
    ],
    whoNeedsThis:
      'All consented Red, Orange, and Green category factories, hospitals, commercial complexes, and infrastructure operators.',
    enquiryDefaultService: 'Environmental Monitoring & Lab Testing',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
