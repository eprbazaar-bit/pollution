import { buildDeptItem, type DepartmentServiceItem } from './eprWasteTypes';

const SEEDS: [string, string, string, string][] = [
  ['swm-rules-compliance', 'SWM Rules Compliance', 'SWM Rules, 2016 Compliance Advisory', 'Implementing wet, dry, and domestic hazardous segregation, ULB handover, and recordkeeping across facilities.'],
  ['bulk-waste-generator', 'Bulk Waste Generator', 'Bulk Waste Generator (BWG) Compliance', 'On-site wet-waste processing, dry-waste channelisation, and local municipal compliance for townships, hotels, and campuses.'],
  ['municipal-waste-management', 'Municipal Waste Management', 'Municipal Solid Waste Management Advisory', 'Technical planning for collection, transfer stations, processing, and legacy-waste remediation.'],
  ['industrial-solid-waste', 'Industrial Solid Waste', 'Industrial Solid Waste Management', 'Categorisation, safe storage, reuse, and disposal planning for non-hazardous manufacturing wastes.'],
  ['waste-segregation', 'Waste Segregation', 'Source Segregation System Design', 'Practical bin infrastructure, signage, staff training, and colour-coded workflows to prevent mixed dumping.'],
  ['composting', 'Composting', 'Composting Systems & Operations', 'Sizing and compliance guidance for aerobic pit, windrow, drum, in-vessel, and vermicomposting systems.'],
  ['organic-waste-processing', 'Organic Waste Processing', 'Organic & Food Waste Processing', 'Evaluating Organic Waste Converters (OWCs), biomethanation, and compost stabilisation options.'],
  ['waste-to-energy', 'Waste-to-Energy', 'Waste-to-Energy (WtE) Feasibility', 'RDF characterisation, feedstock calorific assessment, and regulatory screening for WtE initiatives.'],
  ['material-recovery-facility', 'Material Recovery Facility', 'Material Recovery Facility (MRF) Planning', 'Layout, sorting conveyor, baling, fire-safety, and dry-waste output planning for MRFs.'],
  ['waste-audits', 'Waste Audits', 'On-Site Waste Audits', 'Quantifying waste generation, leakage points, disposal costs, and recovery opportunities across sites.'],
  ['waste-characterization', 'Waste Characterization', 'Waste Characterization Studies', 'Sampling and composition profiling (wet/dry/inert/recyclable/hazardous) to size treatment systems accurately.'],
  ['waste-management-plans', 'Waste Management Plans', 'Integrated Waste Management Plans', 'Site-specific SOPs, vendor matrices, monitoring schedules, and annual reporting templates.'],
];

export const SWM_DEPARTMENT_ITEMS: DepartmentServiceItem[] = SEEDS.map(([slug, shortTitle, title, summary], idx) =>
  buildDeptItem({
    group: 'swm',
    parentPillarId: 'swm-waste-management',
    prefix: '/swm-waste-management/swm',
    slug,
    number: String(idx + 1).padStart(2, '0'),
    shortTitle,
    title,
    classification: 'Authorization / Waste Rule',
    classificationNote: 'Solid Waste Management is governed by SWM Rules, 2016 via Urban Local Bodies and SPCBs/PCCs—it does not carry a standalone centralised CPCB EPR portal.',
    summary,
    applicableLaw: 'Solid Waste Management Rules, 2016 (EP Act, 1986)',
    regulatoryAuthority: 'Urban Local Bodies (ULBs), State Urban Departments & SPCBs/PCCs',
    whoNeedsIt: ['Apartments & townships (BWGs)', 'Hotels, hospitals & malls', 'Industrial campuses & institutions', 'MRF & composting operators'],
    enquiryDefaultService: 'Hazardous & Bio-Medical Waste',
    relatedServices: [
      { to: '/swm-waste-management/swm', label: 'Core SWM Hub', category: 'SWM' },
      { to: '/pollution-control-services/cte-and-cto', label: 'CTE & CTO Services', category: 'Approvals' },
    ],
    portalUrl: 'https://cpcb.gov.in',
    portalName: 'CPCB SWM Guidelines',
  })
);
