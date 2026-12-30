export interface KeywordStrategyEntry {
  keyword: string;
  intent: 'Commercial / Advisory' | 'Transactional / Filing' | 'Informational / Regulatory';
  secondaryKeywords: string[];
  targetPath: string;
  directAnswer: string;
}

export interface DirectAnswerBlock {
  id: string;
  question: string;
  shortAnswer: string;
  definition: string;
  eligibility: string;
  documents: string[];
  sourceLabel: string;
  sourceUrl: string;
}

export const EDITORIAL_REVIEW_INFO = {
  author: 'Environmental Engineering & Compliance Editorial Team',
  reviewer: 'Technical Advisory Desk, Pollution Consultants',
  organization: 'Pollution Consultants (Powered by A2Z Waste Management Solutions)',
  office: '44, Park St, Mullick Bazar, Park Street area, Kolkata, West Bengal 700016',
  email: 'info@pollutionconsultants.in',
  phone: '+91 7439103014',
  lastUpdated: 'December 2026',
  note: 'All regulatory explanations reflect published MoEFCC, CPCB, and SPCB/WBPCB/PCC frameworks verified as of December 2026. No government fees, statutory penalties, approvals, search rankings, or AI-answer placements are fabricated or guaranteed.',
};

export const HIGH_INTENT_KEYWORDS: KeywordStrategyEntry[] = [
  {
    keyword: 'PCB Certificate',
    intent: 'Transactional / Filing',
    secondaryKeywords: ['Pollution Control Board certificate', 'PCB NOC certificate India', 'consent certificate CTE CTO'],
    targetPath: '/pollution-control-services/cte-and-cto',
    directAnswer: 'In India, a "PCB certificate" refers to statutory Consent to Establish (CTE), Consent to Operate (CTO), or waste authorisation issued by your State Pollution Control Board (SPCB/WBPCB) or UT PCC.',
  },
  {
    keyword: 'WBPCB Certificate',
    intent: 'Transactional / Filing',
    secondaryKeywords: ['WBPCB certificate online', 'Silpa Sathi PCB certificate', 'West Bengal pollution certificate'],
    targetPath: '/cpcb-spcb-wbpcb/west-bengal',
    directAnswer: 'West Bengal units apply for WBPCB CTE, CTO, renewal, and hazardous or biomedical waste certificates through the Silpa Sathi single-window portal linked to WBOCMMS.',
  },
  {
    keyword: 'CPCB Certificate',
    intent: 'Transactional / Filing',
    secondaryKeywords: ['CPCB EPR certificate', 'CPCB registration certificate', 'CPCB compliance India'],
    targetPath: '/cpcb-spcb-wbpcb/cpcb',
    directAnswer: 'CPCB issues central registrations and EPR certificates across Plastic, E-Waste, Battery, Waste Tyre, Used Oil, and compostable product certification via official CPCB portals.',
  },
  {
    keyword: 'Pollution Certificate India',
    intent: 'Informational / Regulatory',
    secondaryKeywords: ['pollution NOC for factory', 'pollution approval Red Orange Green', 'environmental certificate India'],
    targetPath: '/search-guides#pcb-certificate',
    directAnswer: 'Required pollution approvals depend on activity category (Red, Orange, Green, or White), waste stream, and state jurisdiction—covering site consents, authorisations, and central EPR where applicable.',
  },
  {
    keyword: 'Pollution Consultant India',
    intent: 'Commercial / Advisory',
    secondaryKeywords: ['industrial pollution consultancy', 'environmental compliance advisor India'],
    targetPath: '/',
    directAnswer: 'Independent technical advisory helping Indian facilities navigate Water Act, Air Act, EP Act, waste rules, and SPCB/CPCB filings.',
  },
  {
    keyword: 'Environmental Consultant India',
    intent: 'Commercial / Advisory',
    secondaryKeywords: ['environmental engineering consultant', 'factory compliance support'],
    targetPath: '/services',
    directAnswer: 'Covers CTE/CTO, EIA/EMP, Environmental Audits, Form V, ETP/STP/ZLD engineering, monitoring, and EPR compliance across 28 States and 8 UTs.',
  },
  {
    keyword: 'CPCB Consultant',
    intent: 'Informational / Regulatory',
    secondaryKeywords: ['CPCB EPR portal help', 'CPCB guidelines India'],
    targetPath: '/cpcb-spcb-wbpcb/cpcb',
    directAnswer: 'CPCB oversees national standards and centralised EPR portals (epr.cpcb.gov.in), while site consents are handled by state SPCBs/PCCs.',
  },
  {
    keyword: 'SPCB Consultant',
    intent: 'Commercial / Advisory',
    secondaryKeywords: ['state pollution control board approvals', 'OCMMS filing support'],
    targetPath: '/cpcb-spcb-wbpcb',
    directAnswer: 'State-specific consent and authorisation advisory mapped across all 28 SPCBs and 8 Union Territory PCCs.',
  },
  {
    keyword: 'WBPCB Consultant',
    intent: 'Commercial / Advisory',
    secondaryKeywords: ['Silpa Sathi WBPCB filing', 'pollution consultant Kolkata Howrah'],
    targetPath: '/cpcb-spcb-wbpcb/west-bengal',
    directAnswer: 'West Bengal units apply for CTE, CTO, renewals, and waste authorisations through Silpa Sathi (silpasathi.wb.gov.in) connected to WBOCMMS.',
  },
  {
    keyword: 'CTE Consultant',
    intent: 'Transactional / Filing',
    secondaryKeywords: ['Consent to Establish application', 'CTE before construction'],
    targetPath: '/pollution-control-services/cte-and-cto',
    directAnswer: 'CTE is mandatory before constructing or installing machinery for Red, Orange, and Green category projects under Water and Air Acts.',
  },
  {
    keyword: 'CTO Consultant',
    intent: 'Transactional / Filing',
    secondaryKeywords: ['Consent to Operate renewal', 'CFO renewal SPCB'],
    targetPath: '/pollution-control-services/cte-and-cto',
    directAnswer: 'CTO (or CFO) must be obtained before commencing commercial production or operations, and renewed prior to expiry.',
  },
  {
    keyword: 'EPR Consultant',
    intent: 'Commercial / Advisory',
    secondaryKeywords: ['PIBO EPR compliance', 'EPR annual return filing'],
    targetPath: '/epr-services',
    directAnswer: 'Advisory for Producers, Importers, Brand Owners, and recyclers across Plastic, E-Waste, Battery, Waste Tyre, and Used Oil EPR frameworks.',
  },
  {
    keyword: 'Plastic EPR Registration',
    intent: 'Transactional / Filing',
    secondaryKeywords: ['PWM Rules PIBO registration', 'Category I-IV plastic EPR'],
    targetPath: '/epr-services/plastic-epr',
    directAnswer: 'Mandatory on CPCB’s Plastic EPR portal (eprplastic.cpcb.gov.in) for covered PIBOs and Plastic Waste Processors under PWM Rules.',
  },
  {
    keyword: 'E-Waste EPR',
    intent: 'Transactional / Filing',
    secondaryKeywords: ['E-Waste Rules 2022 registration', 'EEE producer EPR'],
    targetPath: '/epr-services/e-waste-epr',
    directAnswer: 'Applies to manufacturers, producers, refurbishers, and recyclers of Schedule I electrical and electronic equipment on ewaste2.cpcb.gov.in.',
  },
  {
    keyword: 'Battery EPR',
    intent: 'Transactional / Filing',
    secondaryKeywords: ['BWM Rules 2022 EPR', 'lithium EV battery EPR'],
    targetPath: '/epr-services/battery-epr',
    directAnswer: 'Chemistry-wise registration and recycling obligations for portable, automotive, industrial, and EV batteries via eprbattery.cpcb.gov.in.',
  },
  {
    keyword: 'Solid Waste Management Consultant',
    intent: 'Commercial / Advisory',
    secondaryKeywords: ['SWM Rules 2016 BWG compliance', 'OWC composting MRF'],
    targetPath: '/swm-waste-management',
    directAnswer: 'Supports Bulk Waste Generators, townships, hotels, and ULBs with source segregation, composting, MRF planning, and waste audits.',
  },
  {
    keyword: 'Hazardous Waste Authorization',
    intent: 'Transactional / Filing',
    secondaryKeywords: ['HOWM Rules Form 1', 'Form 4 Form 10 manifest'],
    targetPath: '/swm-waste-management/categories/hazardous-waste',
    directAnswer: 'SPCB/PCC Form 1 authorisation is required for generating, storing, transporting, recycling, or disposing of hazardous waste.',
  },
  {
    keyword: 'Environmental Clearance Consultant',
    intent: 'Commercial / Advisory',
    secondaryKeywords: ['EIA Notification 2006', 'EC Category A B1 B2'],
    targetPath: '/pollution-control-services/environmental-clearance',
    directAnswer: 'Screening, ToR scoping, EIA/EMP compilation, and compliance reporting for Schedule-listed projects via PARIVESH.',
  },
  {
    keyword: 'Air Pollution Monitoring',
    intent: 'Transactional / Filing',
    secondaryKeywords: ['ambient air quality NAAQS', 'stack emission monitoring'],
    targetPath: '/environmental-technical-services/ambient-air-monitoring',
    directAnswer: 'Coordinated PM10, PM2.5, SO2, NO2, and boiler/DG stack emission testing aligned with active consent limits.',
  },
  {
    keyword: 'Water Testing',
    intent: 'Transactional / Filing',
    secondaryKeywords: ['wastewater effluent testing', 'BOD COD TSS analysis'],
    targetPath: '/environmental-technical-services/water-testing',
    directAnswer: 'Raw, potable, borewell, and STP/ETP outlet parameter testing coordinated with accredited laboratories.',
  },
  {
    keyword: 'ETP Consultant',
    intent: 'Commercial / Advisory',
    secondaryKeywords: ['effluent treatment plant design', 'ZLD retrofit'],
    targetPath: '/environmental-technical-services/etp',
    directAnswer: 'Conceptual sizing, hydraulic balance, retrofit evaluation, and performance review for industrial wastewater treatment plants.',
  },
  {
    keyword: 'STP Consultant',
    intent: 'Commercial / Advisory',
    secondaryKeywords: ['sewage treatment plant MBBR SBR MBR', 'STP reuse planning'],
    targetPath: '/environmental-technical-services/stp',
    directAnswer: 'Domestic sewage treatment engineering (MBBR, SBR, MBR, tertiary reuse) for apartments, hospitals, hotels, and IT parks.',
  },
];

export const AEO_DIRECT_ANSWERS: DirectAnswerBlock[] = [
  {
    id: 'pcb-certificate',
    question: 'What is a PCB Certificate (Pollution Control Board Certificate) in India?',
    shortAnswer:
      'A PCB certificate commonly refers to the statutory Consent to Establish (CTE), Consent to Operate (CTO), or waste authorisation granted by a State Pollution Control Board (SPCB/WBPCB) or UT PCC under India’s Water and Air Acts.',
    definition:
      'Official written permission confirming an industrial, healthcare, commercial, or infrastructure facility meets prescribed environmental safeguards and emission/effluent standards.',
    eligibility:
      'Applies to Red, Orange, and Green category activities before setup (CTE) and before operation (CTO), plus facilities handling hazardous, biomedical, plastic, e-waste, or battery streams.',
    documents: [
      'Entity PAN, GST, CIN/Udyam, and authorised signatory proof',
      'Land/lease deed, site layout plan, and process flow diagram',
      'Water balance, ETP/STP scheme, and air emission/APCD details',
      'Category justification, investment slab, and waste disposal details',
    ],
    sourceLabel: 'Central Pollution Control Board (CPCB)',
    sourceUrl: 'https://cpcb.gov.in/',
  },
  {
    id: 'wbpcb-certificate',
    question: 'How do I apply for a WBPCB Certificate in West Bengal?',
    shortAnswer:
      'In West Bengal, businesses apply online for WBPCB CTE, CTO, renewals, amendments, and waste authorisations through the Silpa Sathi portal (silpasathi.wb.gov.in), which routes environmental filings to WBOCMMS.',
    definition:
      'Site-level environmental consent and authorisation issued by the West Bengal Pollution Control Board (WBPCB) for units across Kolkata, Howrah, Dankuni, Sankrail, Haldia, Durgapur, Asansol, Siliguri, and all districts.',
    eligibility:
      'Red, Orange, and Green category manufacturing units, workshops, warehouses with processing, hospitals, hotels, housing complexes, and bulk waste sites operating in West Bengal. White category units generally follow intimation rules.',
    documents: [
      'Trade licence / Udyam / CIN, PAN, and GST documents',
      'Land ownership or registered lease deed & site map',
      'Manufacturing process note, raw materials, and water/waste balance',
      'Previous CTE/CTO order and lab monitoring reports (for renewals)',
    ],
    sourceLabel: 'West Bengal Pollution Control Board & Silpa Sathi',
    sourceUrl: 'https://www.wbpcb.gov.in/',
  },
  {
    id: 'cpcb-certificate',
    question: 'What is a CPCB Certificate and how is it different from a state PCB certificate?',
    shortAnswer:
      'A CPCB certificate usually refers to central national registrations—such as EPR registration certificates (Plastic, E-Waste, Battery, Waste Tyre, Used Oil) or compostable product certification—whereas site-level factory CTE/CTO consents are issued by state SPCBs/WBPCB.',
    definition:
      'Centralised compliance registration or certification administered by the Central Pollution Control Board (CPCB) under the Ministry of Environment, Forest and Climate Change (MoEFCC).',
    eligibility:
      'Producers, Importers, and Brand Owners (PIBOs), registered recyclers/processors, and compostable packaging manufacturers placing covered products or packaging on the Indian market.',
    documents: [
      'PAN, GST, CIN/Udyam, and IEC (for importers)',
      'Product/packaging material weight & category breakdown',
      'Valid state SPCB/WBPCB CTO (mandatory for manufacturers and recyclers)',
    ],
    sourceLabel: 'CPCB Official EPR Portal',
    sourceUrl: 'https://epr.cpcb.gov.in/',
  },
  {
    id: 'cte-vs-cto',
    question: 'What is the difference between CTE and CTO in India?',
    shortAnswer:
      'CTE (Consent to Establish) is obtained before starting construction or installing machinery. CTO (Consent to Operate) is obtained after installation and before commencing commercial operations.',
    definition:
      'Statutory permissions issued by a State Pollution Control Board (SPCB/WBPCB) or Union Territory PCC under Section 25 of the Water Act, 1974 and Section 21 of the Air Act, 1981.',
    eligibility:
      'Required for Red, Orange, and Green category industrial, healthcare, hospitality, and large commercial units. White category units generally follow intimation procedures.',
    documents: [
      'Entity PAN/GST/CIN and authorised signatory ID',
      'Site/land document, layout plan, and process flow diagram',
      'Water balance, effluent/sewage scheme, and air emission/APCD summary',
      'Previous CTE copy and commissioning photos (for CTO stage)',
    ],
    sourceLabel: 'CPCB & State SPCB/OCMMS Guidelines',
    sourceUrl: 'https://cpcb.gov.in/',
  },
  {
    id: 'epr-who-needs',
    question: 'Who needs Extended Producer Responsibility (EPR) registration in India?',
    shortAnswer:
      'Producers, Importers, and Brand Owners (PIBOs) placing covered products or plastic packaging on the Indian market—plus registered recyclers, refurbishers, and processors—must register on the applicable CPCB portal.',
    definition:
      'A statutory policy framework assigning end-of-life collection, recycling, or environmentally sound disposal accountability to producers and obligated entities.',
    eligibility:
      'Covers Plastic Packaging (PWM Rules), E-Waste (Schedule I EEE), Batteries (BWM Rules), Waste Tyres, and Used Oil (HOWM amendment). Pure glass and pure paper currently do not have standalone central CPCB EPR portals.',
    documents: [
      'GST certificate, PAN, CIN/Udyam, and IEC (if importer)',
      'Product/packaging material weight data (SKU/HSN-wise)',
      'Valid SPCB/PCC CTO (mandatory for manufacturers & recyclers)',
    ],
    sourceLabel: 'CPCB Common EPR Portal',
    sourceUrl: 'https://epr.cpcb.gov.in/',
  },
  {
    id: 'form-v-statement',
    question: 'What is Environmental Statement (Form V) and who must file it?',
    shortAnswer:
      'Form V is an annual environmental audit summary filed under Rule 14 of the Environment (Protection) Rules, 1986 by facilities holding valid consent under the Water or Air Acts.',
    definition:
      'A standardised reporting template comparing water consumption, raw materials, pollutants discharged (air & water), hazardous/solid waste generated, and pollution-abatement measures.',
    eligibility:
      'Every person carrying on an industry, operation, or process requiring consent under Water Act, 1974 / Air Act, 1981 or authorisation under HOWM Rules.',
    documents: [
      'Previous financial year production & raw-material records',
      'Water meter & fuel consumption logs',
      'Lab monitoring reports and hazardous waste Form 4 figures',
    ],
    sourceLabel: 'Environment (Protection) Rules, 1986 – MoEFCC',
    sourceUrl: 'https://moef.gov.in/',
  },
];

export const REGULATORY_COMPARISON_ROWS = [
  {
    framework: 'CTE & CTO (Water & Air Acts)',
    authority: 'State SPCB / WBPCB / UT PCC',
    portal: 'Silpa Sathi / State OCMMS',
    status: 'Active — Site-Level Statutory',
    keyOutput: 'Consent Order (with validity & limits)',
  },
  {
    framework: 'Plastic Packaging EPR',
    authority: 'CPCB (with SPCB enforcement)',
    portal: 'eprplastic.cpcb.gov.in',
    status: 'Active — Centralised EPR',
    keyOutput: 'PIBO / PWP Registration & Credits',
  },
  {
    framework: 'E-Waste & Battery EPR',
    authority: 'CPCB',
    portal: 'ewaste2 / eprbattery.cpcb.gov.in',
    status: 'Active — Centralised EPR',
    keyOutput: 'Registration & Annual Target Returns',
  },
  {
    framework: 'Hazardous Waste (HOWM Rules)',
    authority: 'State SPCB / PCC',
    portal: 'State OCMMS / EC-MPCB / XGN',
    status: 'Active — Authorisation',
    keyOutput: 'Form 1 Order, Form 10 Manifest, Form 4',
  },
  {
    framework: 'Solid Waste / BWG (SWM Rules)',
    authority: 'Urban Local Body & SPCB',
    portal: 'Municipal / State Channels',
    status: 'Active — Local Mandate (Not Central EPR)',
    keyOutput: 'Segregation & Processing Plan',
  },
  {
    framework: 'Environmental Clearance (EC)',
    authority: 'MoEFCC / SEIAA',
    portal: 'PARIVESH Portal',
    status: 'Active — Schedule-Listed Projects',
    keyOutput: 'EC Order & Half-Yearly Reports',
  },
];
