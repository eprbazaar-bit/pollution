import type { MediaKey } from '../lib/media';

export type PillarId =
  | 'pollution-control-services'
  | 'epr-services'
  | 'swm-waste-management'
  | 'environmental-technical-services';

export interface PillarMeta {
  id: PillarId;
  code: string;
  navLabel: string;
  shortTitle: string;
  title: string;
  basePath: string;
  description: string;
  heroSummary: string;
  mediaKey: MediaKey;
  enquiryDefaultService: string;
}

export interface CatalogService {
  pillarId: PillarId;
  slug: string;
  number: string;
  shortTitle: string;
  title: string;
  summary: string;
  overview: string;
  applicability: string;
  mediaKey: MediaKey;
  deliverables: string[];
  processSteps: { title: string; detail: string }[];
  documentsNeeded: string[];
  regulatoryFramework: string[];
  relatedServiceRefs: { pillarId: PillarId; slug: string }[];
  relatedIndustries: string[];
  featuredLocationSlugs: string[];
  enquiryDefaultService: string;
}

export const PILLARS: PillarMeta[] = [
  {
    id: 'pollution-control-services',
    code: 'A',
    navLabel: 'Pollution Control Services',
    shortTitle: 'Pollution Control',
    title: 'Environmental Consultancy & Pollution Control Approvals',
    basePath: '/pollution-control-services',
    description:
      'SPCB/PCC approvals, CTE & CTO, Environmental Clearance, EIA/EMP, audits, Form V statements, compliance, and ESG advisory.',
    heroSummary:
      'Structured statutory and engineering consultancy guiding factories, infrastructure projects, hospitals, and commercial estates through Indian environmental approvals.',
    mediaKey: 'fieldEngineers',
    enquiryDefaultService: 'SPCB / PCC Consent (CTE & CTO)',
  },
  {
    id: 'epr-services',
    code: 'B',
    navLabel: 'EPR Services',
    shortTitle: 'EPR Services',
    title: 'Extended Producer Responsibility (EPR) Department',
    basePath: '/epr-services',
    description:
      'Dedicated coverage for Plastic, E-Waste, Battery, Waste Tyre, Used Oil, Non-Ferrous Metal, ELV, Glass, Paper, Packaging & EPR Consultancy.',
    heroSummary:
      'Accurate, rule-specific guidance distinguishing active CPCB EPR portals, expanding EPR amendments, and waste streams without standalone central EPR frameworks.',
    mediaKey: 'wasteRecycling',
    enquiryDefaultService: 'EPR Compliance & Registration',
  },
  {
    id: 'swm-waste-management',
    code: 'C',
    navLabel: 'SWM and Waste Management',
    shortTitle: 'SWM & Waste',
    title: 'Solid Waste Management & Industrial Waste Department',
    basePath: '/swm-waste-management',
    description:
      'SWM, Bulk Waste Generators, Biomedical, Hazardous, Plastic, E-Waste, Battery, C&D, Liquid, Organic, Composting & Recycling.',
    heroSummary:
      'End-to-end compliance guides for municipal, bulk generator, hazardous, biomedical, industrial, and recovery waste streams across India.',
    mediaKey: 'wasteRecycling',
    enquiryDefaultService: 'Hazardous, Bio-Medical & Industrial Waste',
  },
  {
    id: 'environmental-technical-services',
    code: 'D',
    navLabel: 'Environmental Technical Services',
    shortTitle: 'Technical Services',
    title: 'Environmental Testing, Monitoring & Treatment Engineering',
    basePath: '/environmental-technical-services',
    description:
      'Water, wastewater, ambient air, stack & noise monitoring; ETP, STP, ZLD, environmental engineering & pollution control systems.',
    heroSummary:
      'Practical field-oriented advisory connecting analytical monitoring data with robust wastewater treatment and air emission control engineering.',
    mediaKey: 'labTesting',
    enquiryDefaultService: 'ETP / STP / ZLD Engineering',
  },
];

type Seed = [string, string, string, string, string, MediaKey];

function makeCatalog(
  pillarId: PillarId,
  enquiryDefaultService: string,
  fw: string[],
  seeds: Seed[]
): CatalogService[] {
  return seeds.map(([slug, shortTitle, title, summary, applicability, mediaKey], idx) => {
    const num = String(idx + 1).padStart(2, '0');
    return {
      pillarId,
      slug,
      number: num,
      shortTitle,
      title,
      summary,
      overview: `${summary} Our team prepares clear technical documentation, reconciles process and regulatory records, and aligns every submission with active MoEFCC, CPCB, and state SPCB/PCC guidelines without guaranteeing statutory outcomes.`,
      applicability,
      mediaKey,
      deliverables: [
        'Applicability review and issuing-authority verification',
        'Structured documentation checklist and technical compilation',
        'Portal filing assistance and clarification-query support',
        'Ongoing recordkeeping and annual compliance alignment',
      ],
      processSteps: [
        { title: 'Initial Scoping', detail: 'Review activity, capacity, location, and existing approvals.' },
        { title: 'Data & Technical Review', detail: 'Validate mass balances, testing data, or portal records.' },
        { title: 'Submission Readiness', detail: 'Assemble complete annexures matching authority formats.' },
        { title: 'Compliance Tracking', detail: 'Map renewal windows, returns, and monitoring schedules.' },
      ],
      documentsNeeded: [
        'Entity registration (PAN, GST, CIN/Udyam) and authorised signatory ID',
        'Facility location, land/lease documents, and process flow summary',
        'Prior consents, authorisations, or portal filings (where applicable)',
      ],
      regulatoryFramework: fw,
      relatedServiceRefs: (
        [
          { pillarId: 'pollution-control-services', slug: 'cte-and-cto' },
          { pillarId: 'environmental-technical-services', slug: 'water-testing' },
          { pillarId: 'swm-waste-management', slug: 'hazardous-waste' },
        ] as { pillarId: PillarId; slug: string }[]
      ).filter((r) => !(r.pillarId === pillarId && r.slug === slug)),
      relatedIndustries: ['Manufacturing & MSMEs', 'Pharmaceuticals & Chemicals', 'Healthcare & Hospitality', 'Real Estate & Infrastructure'],
      featuredLocationSlugs: ['west-bengal', 'maharashtra', 'gujarat', 'delhi-ncr', 'karnataka', 'tamil-nadu'],
      enquiryDefaultService,
    };
  });
}

export const CATALOG_SERVICES: CatalogService[] = [
  ...makeCatalog(
    'pollution-control-services',
    'SPCB / PCC Consent (CTE & CTO)',
    ['Water Act, 1974', 'Air Act, 1981', 'Environment (Protection) Act, 1986'],
    [
      ['pcb-approvals', 'PCB Approvals', 'Pollution Control Board Approvals (SPCB / PCC / WBPCB)', 'Consolidated advisory for statutory board registrations, consents, renewals, and compliance notices.', 'Industrial, commercial, healthcare, and infrastructure projects across India.', 'fieldEngineers'],
      ['cte-and-cto', 'CTE & CTO', 'Consent to Establish (CTE) & Consent to Operate (CTO)', 'Preparation and portal submission support for fresh, expansion, amendment, and renewal CTE/CTO orders.', 'Red, Orange, and Green category factories, hotels, hospitals, and commercial complexes.', 'fieldEngineers'],
      ['environmental-clearance', 'Environmental Clearance', 'Environmental Clearance (EC) Advisory', 'Screening, category determination (A/B1/B2), ToR preparation, and compliance coordination for EC projects.', 'Projects listed in the Schedule to EIA Notification, 2006 (as amended).', 'fieldEngineers'],
      ['eia-and-emp', 'EIA & EMP', 'Environmental Impact Assessment (EIA) & EMP', 'Baseline study scoping, impact mitigation planning, and Environmental Management Plan compilation.', 'Mining, infrastructure, chemical, thermal, port, and large building projects.', 'airEmissions'],
      ['environmental-audit', 'Environmental Audit', 'Environmental Compliance Audit', 'Structured site audits reviewing consents, ETP/STP performance, air controls, and waste manifests.', 'Operating plants preparing for renewals, customer ESG audits, or inspections.', 'fieldEngineers'],
      ['environmental-statements', 'Environmental Statements', 'Annual Environmental Statement (Form V)', 'Reconciliation of water, fuel, raw material, emission, and waste data for Rule 14 Form V submissions.', 'All units holding valid CTO/CCA under Water or Air Acts.', 'labTesting'],
      ['environmental-compliance', 'Environmental Compliance', 'Ongoing Environmental Compliance Management', 'Compliance calendars, half-yearly EC reports, show-cause technical replies, and recordkeeping.', 'Multi-site enterprises and regulated industrial plants.', 'fieldEngineers'],
      ['esg-and-sustainability', 'ESG & Sustainability', 'ESG & Environmental Sustainability Advisory', 'Water stewardship, waste diversion, emissions data inventories, and regulatory readiness reporting.', 'Exporters, listed entities, and corporate supply chains.', 'heroWaterTreatment'],
    ]
  ),
  ...makeCatalog(
    'epr-services',
    'EPR Registration & Compliance',
    ['PWM Rules, 2016 (as amended)', 'E-Waste Rules, 2022', 'BWM Rules, 2022', 'HOWM EPR Amendments'],
    [
      ['plastic-epr', 'Plastic EPR', 'Plastic Packaging EPR Compliance', 'PIBO and Plastic Waste Processor (PWP) registration, Category I–IV targets, credits, and returns via CPCB portal.', 'Producers, importers, brand owners using plastic packaging, and PWPs.', 'wasteRecycling'],
      ['e-waste-epr', 'E-Waste EPR', 'E-Waste (Management) Rules EPR', 'Registration, target tracking, and certificate exchange for Schedule I electrical & electronic equipment.', 'EEE producers, manufacturers, refurbishers, and recyclers.', 'wasteRecycling'],
      ['battery-epr', 'Battery EPR', 'Battery Waste Management EPR', 'Chemistry-wise registration and recycling target reconciliation for portable, automotive, industrial & EV batteries.', 'Battery producers, importers, and authorised recyclers.', 'wasteRecycling'],
      ['waste-tyre-epr', 'Waste Tyre EPR', 'Waste Tyre EPR Compliance', 'Obligation mapping, portal filing, and credit reconciliation for new/imported tyres and retreaders/recyclers.', 'Tyre manufacturers, importers, vehicle importers, and tyre recyclers.', 'wasteRecycling'],
      ['used-oil-epr', 'Used Oil EPR', 'Used Oil EPR Framework', 'Registration and re-refining traceability advisory under the HOWM Used Oil EPR amendment.', 'Base-oil/lubricant producers, importers, collection agents, and re-refiners.', 'wasteRecycling'],
      ['non-ferrous-metal-epr', 'Non-Ferrous Metal EPR', 'Non-Ferrous Metal Scrap EPR', 'Emerging registration and target readiness for aluminium, copper, and zinc scrap under MoEFCC EPR notifications.', 'Non-ferrous metal producers, importers, and registered recyclers.', 'wasteRecycling'],
      ['elv-epr', 'ELV Framework', 'End-of-Life Vehicles (ELV) Compliance', 'Advisory aligned with MoEFCC ELV rules and Registered Vehicle Scrapping Facility (RVSF) interfaces.', 'Vehicle manufacturers, importers, and scrapping facilities.', 'wasteRecycling'],
      ['glass-epr', 'Glass Packaging', 'Glass Packaging & Recovery Guidance', 'Clarifying current legal status—no standalone central CPCB EPR portal exists for pure glass—plus dry-waste recovery.', 'Beverage, food, pharma, and packaging brands using glass containers.', 'wasteRecycling'],
      ['paper-epr', 'Paper Packaging', 'Paper & Paperboard Packaging Guidance', 'Distinguishing pure paper recovery (SWM Rules) from plastic-laminated paper covered under Plastic EPR.', 'Packaging converters, print houses, and FMCG brands.', 'wasteRecycling'],
      ['packaging-waste', 'Packaging Waste', 'Multi-Material Packaging Waste Strategy', 'Sorting rigid, flexible, MLP, paper, metal, and glass packaging into accurate legal compliance buckets.', 'FMCG, D2C, retail, and e-commerce brands.', 'wasteRecycling'],
      ['other-epr-frameworks', 'Other EPR Frameworks', 'Other & Emerging EPR Frameworks', 'Monitoring draft/notified MoEFCC producer responsibility expansions and state-level recovery mandates.', 'Corporate compliance teams tracking future obligations.', 'wasteRecycling'],
    ]
  ),
  ...makeCatalog(
    'swm-waste-management',
    'Hazardous, Bio-Medical & Industrial Waste',
    ['SWM Rules, 2016', 'HOWM Rules, 2016', 'BMW Rules, 2016', 'C&D Waste Rules, 2016'],
    [
      ['swm', 'Solid Waste (SWM)', 'Solid Waste Management (SWM)', 'Source segregation, Bulk Waste Generator duties, and ULB-compliant processing plans.', 'Townships, apartments, hotels, campuses, and urban local bodies.', 'wasteRecycling'],
      ['biomedical-waste', 'Biomedical Waste', 'Bio-Medical Waste (BMW) Management', 'Form II authorisation, CBWTF linkage, 4-bin segregation, and annual Form IV returns.', 'Hospitals, clinics, nursing homes, dental practices, and labs.', 'labTesting'],
      ['hazardous-waste', 'Hazardous Waste', 'Hazardous Waste Management', 'Form 1 authorisation, safe storage, Form 10 manifests, TSDF tie-ups, and Form 4 reporting.', 'Chemicals, pharma, automotive, electroplating, and manufacturing units.', 'wasteRecycling'],
      ['plastic-waste', 'Plastic Waste', 'Plastic Waste Management', 'Post-consumer segregation, SUP ban compliance, and recycler/PWP linkage.', 'Manufacturers, recyclers, brand owners, and commercial sites.', 'wasteRecycling'],
      ['e-waste', 'E-Waste', 'E-Waste Management', 'Safe storage, authorised dismantler/recycler channelisation, and inventory tracking.', 'IT parks, corporates, schools, electronics makers, and recyclers.', 'wasteRecycling'],
      ['battery-waste', 'Battery Waste', 'Battery Waste Management', 'Collection, safe storage, neutralisation, and authorised recycler transfer protocols.', 'Auto workshops, UPS/telecom users, EV operators, and recyclers.', 'wasteRecycling'],
      ['industrial-waste', 'Industrial Waste', 'Industrial Non-Hazardous Waste', 'By-product recovery, ash/slag management, and waste audit workflows for factories.', 'Steel, power, cement, textile, food, and engineering plants.', 'wasteRecycling'],
      ['cd-waste', 'C&D Waste', 'Construction & Demolition (C&D) Waste', 'Site segregation, dust control, authorised disposal, and recycled aggregate reuse planning.', 'Builders, infrastructure contractors, and redevelopment projects.', 'fieldEngineers'],
      ['liquid-waste', 'Liquid Waste', 'Industrial & Domestic Liquid Waste', 'Effluent segregation, grease-trap/pretreatment, and treated water recycling advisory.', 'Factories, kitchens, hospitals, and commercial developments.', 'heroWaterTreatment'],
      ['organic-waste', 'Organic Waste', 'Organic & Food Waste Processing', 'On-site OWC sizing, biomethanation options, and compost quality checks.', 'Hotels, malls, societies, canteens, and agro-processors.', 'wasteRecycling'],
      ['composting', 'Composting', 'Composting Systems & Operations', 'Pit, windrow, in-vessel, and vermicomposting planning with odour and leachate controls.', 'Bulk Waste Generators and institutional campuses.', 'wasteRecycling'],
      ['recycling-recovery', 'Recycling & Recovery', 'Material Recycling & Resource Recovery', 'Dry-waste recovery, MRF planning, co-processing evaluation, and circularity audits.', 'Waste processors, industrial estates, and corporate campuses.', 'wasteRecycling'],
    ]
  ),
  ...makeCatalog(
    'environmental-technical-services',
    'ETP / STP / ZLD Engineering',
    ['EP Rules, 1986 Schedule VI', 'NAAQS, 2009', 'Noise Pollution Rules, 2000'],
    [
      ['water-testing', 'Water Testing', 'Water Quality Testing Coordination', 'Sampling plans and parameter review for raw, potable, process, and groundwater sources.', 'Factories, townships, hospitals, and food/beverage units.', 'labTesting'],
      ['wastewater-testing', 'Wastewater Testing', 'Wastewater & Effluent Testing', 'Inlet/outlet ETP and STP testing coordination (pH, BOD, COD, TSS, TDS, oil & grease, metals).', 'All industries and buildings operating ETP/STP units.', 'labTesting'],
      ['ambient-air-monitoring', 'Ambient Air Monitoring', 'Ambient Air Quality Monitoring', 'PM10, PM2.5, SO2, NO2, and site-boundary monitoring aligned with NAAQS and consent terms.', 'Industrial plants, construction sites, and mines.', 'airEmissions'],
      ['stack-monitoring', 'Stack Monitoring', 'Stack Emission Monitoring', 'Boiler, furnace, kiln, process vent, and DG set flue gas monitoring coordination.', 'Industries with combustion or process emission stacks.', 'airEmissions'],
      ['noise-monitoring', 'Noise Monitoring', 'Ambient & DG Set Noise Monitoring', 'Day/night dB(A) boundary and acoustic-enclosure verification under Noise Pollution Rules.', 'Factories, commercial complexes, hospitals, and DG installations.', 'airEmissions'],
      ['etp', 'ETP Engineering', 'Effluent Treatment Plant (ETP) Advisory', 'Conceptual engineering, hydraulic sizing, retrofit evaluation, and O&M troubleshooting.', 'Chemical, textile, pharma, food, dairy, and engineering plants.', 'heroWaterTreatment'],
      ['stp', 'STP Engineering', 'Sewage Treatment Plant (STP) Advisory', 'MBBR, SBR, MBR, and tertiary reuse planning for apartments, IT parks, hotels, and hospitals.', 'Commercial, institutional, healthcare, and residential sites.', 'heroWaterTreatment'],
      ['zld', 'ZLD Systems', 'Zero Liquid Discharge (ZLD) Engineering', 'RO, MEE, ATFD, and evaporator feasibility evaluation for closed-loop industrial reuse.', 'Textiles, bulk drugs/APIs, distilleries, and water-stressed clusters.', 'heroWaterTreatment'],
      ['environmental-engineering', 'Environmental Engineering', 'Environmental Engineering Advisory', 'Integrated water balance, utility retrofits, odour abatement, and plant upgrade scoping.', 'Greenfield and brownfield industrial expansions.', 'fieldEngineers'],
      ['pollution-control-systems', 'Pollution Control Systems', 'Air & Water Pollution Control Systems', 'Technical evaluation of bag filters, wet scrubbers, cyclones, ESPs, and filter presses.', 'Manufacturing plants upgrading control efficiency.', 'airEmissions'],
    ]
  ),
];

export function getPillarById(id: PillarId): PillarMeta | undefined {
  return PILLARS.find((p) => p.id === id);
}

export function getServicesByPillar(pillarId: PillarId): CatalogService[] {
  return CATALOG_SERVICES.filter((s) => s.pillarId === pillarId);
}

export function getCatalogService(pillarId: PillarId, slug: string): CatalogService | undefined {
  return CATALOG_SERVICES.find((s) => s.pillarId === pillarId && s.slug === slug);
}
