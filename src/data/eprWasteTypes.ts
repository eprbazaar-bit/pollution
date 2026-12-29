import type { PillarId } from './catalog';

export type DeptGroup = 'epr-consultancy' | 'swm' | 'other-waste';

export type FrameworkClassification =
  | 'Active Centralised EPR Portal'
  | 'Amended / Expanding EPR Rule'
  | 'No Standalone Central EPR Portal'
  | 'Authorization / Waste Rule'
  | 'Cross-Stream Consultancy';

export interface DepartmentServiceItem {
  slug: string;
  group: DeptGroup;
  parentPillarId: PillarId;
  urlPath: string;
  number: string;
  title: string;
  shortTitle: string;
  classification: FrameworkClassification;
  classificationNote: string;
  summary: string;
  applicableLaw: string;
  regulatoryAuthority: string;
  whoNeedsIt: string[];
  registrationRequirements: string;
  documents: string[];
  procedure: string[];
  reporting: string;
  faqs: { q: string; a: string }[];
  relatedServices: { to: string; label: string; category: string }[];
  specialistLinks: { name: string; url: string; note: string; external?: boolean }[];
  enquiryDefaultService: string;
}

export interface EprMatrixRow {
  stream: string;
  governingRule: string;
  portalStatus: 'Active CPCB Portal' | 'Notified / Expanding' | 'No Standalone EPR Portal';
  distinctionNote: string;
  to: string;
}

export const EPR_LEGAL_DISTINCTION_MATRIX: EprMatrixRow[] = [
  { stream: 'Plastic Packaging', governingRule: 'PWM Rules, 2016 (as amended)', portalStatus: 'Active CPCB Portal', distinctionNote: 'Category I–IV packaging targets via CPCB Common EPR / Plastic EPR portal.', to: '/epr-services/plastic-epr' },
  { stream: 'E-Waste (EEE)', governingRule: 'E-Waste (Management) Rules, 2022', portalStatus: 'Active CPCB Portal', distinctionNote: 'Schedule I EEE & solar PV targets settled via digital certificates on ewaste2.cpcb.gov.in.', to: '/epr-services/e-waste-epr' },
  { stream: 'Battery Waste', governingRule: 'Battery Waste Management Rules, 2022', portalStatus: 'Active CPCB Portal', distinctionNote: 'Portable, automotive, industrial & EV chemistries via eprbattery.cpcb.gov.in.', to: '/epr-services/battery-epr' },
  { stream: 'Waste Tyres', governingRule: 'HOWM Rules (Tyre EPR Amendment)', portalStatus: 'Active CPCB Portal', distinctionNote: 'New/imported tyre obligations tracked on eprtyres.cpcb.gov.in.', to: '/epr-services/waste-tyre-epr' },
  { stream: 'Used Oil', governingRule: 'HOWM Rules (Used Oil EPR Amendment)', portalStatus: 'Notified / Expanding', distinctionNote: 'Base-oil/lubricant re-refining traceability via CPCB Common EPR portal.', to: '/epr-services/used-oil-epr' },
  { stream: 'Non-Ferrous Metals & ELV', governingRule: 'MoEFCC EPR Amendments / ELV Rules', portalStatus: 'Notified / Expanding', distinctionNote: 'Separate rules for aluminium/copper/zinc scrap and vehicle scrapping.', to: '/epr-services/non-ferrous-metal-epr' },
  { stream: 'Pure Glass & Pure Paper Packaging', governingRule: 'SWM Rules, 2016 (dry-waste recovery)', portalStatus: 'No Standalone EPR Portal', distinctionNote: 'Not governed by a standalone centralized CPCB EPR portal; only plastic-laminated paper touches Plastic EPR.', to: '/epr-services/glass-epr' },
];

export function buildDeptItem(
  cfg: {
    group: DeptGroup;
    parentPillarId: PillarId;
    prefix: string;
    slug: string;
    number: string;
    shortTitle: string;
    title: string;
    classification: FrameworkClassification;
    classificationNote: string;
    summary: string;
    applicableLaw: string;
    regulatoryAuthority: string;
    whoNeedsIt: string[];
    enquiryDefaultService: string;
    relatedServices: { to: string; label: string; category: string }[];
    portalUrl?: string;
    portalName?: string;
  }
): DepartmentServiceItem {
  return {
    slug: cfg.slug,
    group: cfg.group,
    parentPillarId: cfg.parentPillarId,
    urlPath: `${cfg.prefix}/${cfg.slug}`,
    number: cfg.number,
    title: cfg.title,
    shortTitle: cfg.shortTitle,
    classification: cfg.classification,
    classificationNote: cfg.classificationNote,
    summary: cfg.summary,
    applicableLaw: cfg.applicableLaw,
    regulatoryAuthority: cfg.regulatoryAuthority,
    whoNeedsIt: cfg.whoNeedsIt,
    registrationRequirements:
      'Requirements depend strictly on the applicable rule, business role (PIBO, generator, recycler, processor, or BWG), and jurisdiction. Verify active registration criteria on official CPCB or SPCB/PCC portals before filing.',
    documents: [
      'Entity PAN, GST certificate, CIN/Udyam, and authorised signatory ID',
      'Facility location, valid CTE/CTO (where site-based), and process summary',
      'Quantitative material/waste/packaging weight records and prior returns',
      'Valid TSDF, CBWTF, or authorised recycler agreements (as applicable)',
    ],
    procedure: [
      'Confirm legal applicability, category, and correct issuing authority (CPCB vs SPCB/PCC).',
      'Compile documentary, weight-based, and technical records matching portal formats.',
      'Submit application on the designated official portal and address scrutiny queries promptly.',
      'Maintain operational registers, certificates, and periodic/annual returns.',
    ],
    reporting:
      'Statutory reporting formats and deadlines differ by rule (e.g., EPR annual returns on epr.cpcb.gov.in, Form 4 for hazardous waste, Form IV for BMW, and Form V under Rule 14). Always confirm live filing schedules on official portals.',
    faqs: [
      {
        q: `Are requirements identical across all EPR and waste categories for ${cfg.shortTitle}?`,
        a: 'No. Every statutory waste rule and EPR framework in India carries its own legal triggers, portal modules, calculation metrics, and reporting timelines.',
      },
      {
        q: 'Can Pollution Consultants guarantee approval or registration timelines?',
        a: 'No. Final approvals, registrations, renewals, and inspections rest solely with the competent statutory authority (CPCB, SPCB, PCC, or ULB).',
      },
    ],
    relatedServices: cfg.relatedServices,
    specialistLinks: [
      ...(cfg.portalUrl && cfg.portalName
        ? [{ name: cfg.portalName, url: cfg.portalUrl, note: 'Official Government of India portal', external: true }]
        : [{ name: 'CPCB Unified Common EPR Portal', url: 'https://epr.cpcb.gov.in', note: 'Centralised EPR Single Sign-On portal', external: true }]),
      { name: 'National & State Board Directory', url: '/cpcb-spcb-wbpcb', note: 'CPCB, all 28 SPCBs & 8 UT PCCs' },
    ],
    enquiryDefaultService: cfg.enquiryDefaultService,
  };
}
