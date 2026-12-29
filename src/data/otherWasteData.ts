import { buildDeptItem, type DepartmentServiceItem, type FrameworkClassification } from './eprWasteTypes';

const SEEDS: [string, string, string, string, FrameworkClassification, string, string][] = [
  ['hazardous-waste', 'Hazardous Waste', 'Hazardous Waste Compliance', 'Form 1 authorisation, safe storage, Form 10 manifests, TSDF tie-ups, and Form 4 reporting.', 'Authorization / Waste Rule', 'HOWM Rules, 2016', 'Concerned SPCB / PCC'],
  ['biomedical-waste', 'Biomedical Waste', 'Bio-Medical Waste (BMW) Compliance', 'Form II authorisation, CBWTF linkage, 4-bin segregation, barcoding, and Form IV returns.', 'Authorization / Waste Rule', 'BMW Management Rules, 2016', 'Concerned SPCB / PCC'],
  ['e-waste', 'E-Waste', 'E-Waste Stream Compliance', 'Safe storage, authorised dismantler/recycler channelisation, and EPR certificate interface.', 'Active Centralised EPR Portal', 'E-Waste (Management) Rules, 2022', 'CPCB (EPR) & SPCB/PCC (CTO)'],
  ['plastic-waste', 'Plastic Waste', 'Plastic Waste Stream Compliance', 'Segregation, SUP ban enforcement, PWP compliance, and Plastic Packaging EPR alignment.', 'Active Centralised EPR Portal', 'PWM Rules, 2016 (as amended)', 'CPCB (EPR) & SPCB/PCC'],
  ['battery-waste', 'Battery Waste', 'Battery Waste Stream Compliance', 'Safe storage, chemistry tracking, authorised recycling, and Battery EPR reporting.', 'Active Centralised EPR Portal', 'Battery Waste Management Rules, 2022', 'CPCB (EPR) & SPCB/PCC'],
  ['construction-and-demolition-waste', 'C&D Waste', 'Construction & Demolition (C&D) Waste', 'Segregation, dust suppression, authorised transport, and recycled aggregate compliance.', 'Authorization / Waste Rule', 'C&D Waste Management Rules, 2016', 'ULBs & SPCB/PCC'],
  ['liquid-waste', 'Liquid Waste', 'Liquid Waste Management', 'Segregation, ETP/STP pre-treatment, oil/grease traps, and discharge/reuse compliance.', 'Authorization / Waste Rule', 'Water Act, 1974 & EP Rules Schedule VI', 'Concerned SPCB / PCC'],
  ['industrial-waste', 'Industrial Waste', 'Industrial Non-Hazardous Waste', 'Slag, ash, scrap, and packaging waste recovery, storage, and audit tracking.', 'Authorization / Waste Rule', 'Water/Air Acts & Consent Conditions', 'Concerned SPCB / PCC'],
  ['fly-ash', 'Fly Ash', 'Fly Ash Utilisation & Compliance', 'Ash pond safety, utilisation target tracking, and annual compliance reporting for thermal/captive power units.', 'Authorization / Waste Rule', 'MoEFCC Fly Ash Notification (EPA, 1986)', 'MoEFCC, CPCB & SPCB/PCC'],
  ['used-oil', 'Used Oil', 'Used Oil Management & EPR', 'Authorised storage, collection traceability, and re-refining EPR readiness.', 'Amended / Expanding EPR Rule', 'HOWM Rules (Used Oil EPR Amendment)', 'CPCB (EPR) & SPCB/PCC'],
  ['waste-tyres', 'Waste Tyres', 'Waste Tyres Management & EPR', 'Authorised recycling/pyrolysis standards, CTO prerequisites, and Tyre EPR portal compliance.', 'Active Centralised EPR Portal', 'HOWM Rules (Tyre EPR Amendment)', 'CPCB (EPR) & SPCB/PCC'],
  ['non-ferrous-metal-waste', 'Non-Ferrous Metal Waste', 'Non-Ferrous Metal Scrap & EPR', 'Aluminium, copper, and zinc scrap handling and emerging MoEFCC EPR module compliance.', 'Amended / Expanding EPR Rule', 'MoEFCC Non-Ferrous Metal Scrap EPR Rules', 'CPCB (EPR) & SPCB/PCC'],
];

export const OTHER_WASTE_CATEGORY_ITEMS: DepartmentServiceItem[] = SEEDS.map(
  ([slug, shortTitle, title, summary, classification, applicableLaw, regulatoryAuthority], idx) =>
    buildDeptItem({
      group: 'other-waste',
      parentPillarId: 'swm-waste-management',
      prefix: '/swm-waste-management/categories',
      slug,
      number: String(idx + 1).padStart(2, '0'),
      shortTitle,
      title,
      classification,
      classificationNote:
        classification === 'Authorization / Waste Rule'
          ? 'Governed primarily through SPCB/PCC authorizations, ULB duties, or standalone MoEFCC notifications—not a standalone EPR portal.'
          : 'Subject to specific EPR portal rules alongside underlying state SPCB/PCC CTO and waste authorization prerequisites.',
      summary,
      applicableLaw,
      regulatoryAuthority,
      whoNeedsIt: ['Industrial generators', 'Commercial & healthcare sites', 'Recyclers & re-processors', 'Transporters & TSDF/CBWTF users'],
      enquiryDefaultService: 'Hazardous & Bio-Medical Waste',
      relatedServices: [
        { to: '/swm-waste-management', label: 'SWM & Waste Hub', category: 'Waste' },
        { to: '/cpcb-spcb-wbpcb', label: 'Board Directory', category: 'Directory' },
      ],
    })
);
