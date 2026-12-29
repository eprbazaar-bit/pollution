import type { PillarId } from './catalog';

export const LAST_VERIFIED_LABEL = 'December 2026';

export type KnowledgeTopicCategory =
  | 'Core Acts & Framework'
  | 'Consents & Clearances'
  | 'Waste Management Rules'
  | 'EPR Frameworks'
  | 'Standards & Monitoring'
  | 'Reporting & Compliance';

export const KNOWLEDGE_TOPIC_CATEGORIES: KnowledgeTopicCategory[] = [
  'Core Acts & Framework',
  'Consents & Clearances',
  'Waste Management Rules',
  'EPR Frameworks',
  'Standards & Monitoring',
  'Reporting & Compliance',
];

export type RuleStatus =
  | 'Act (In Force)'
  | 'Current Rule'
  | 'Amended Framework'
  | 'Standards & Norms'
  | 'Procedural Framework';

export type AudienceSlug =
  | 'beginners'
  | 'factory-owners'
  | 'manufacturers'
  | 'importers'
  | 'brand-owners'
  | 'recyclers'
  | 'waste-processors'
  | 'environmental-professionals';

export interface AudienceTrack {
  slug: AudienceSlug;
  label: string;
  title: string;
  summary: string;
  keyFocus: string[];
  priorityActions: string[];
  recommendedTopicSlugs: string[];
  recommendedServices: { pillarId: PillarId; slug: string; label: string }[];
}

export interface KnowledgeTopic {
  slug: string;
  number: string;
  shortTitle: string;
  title: string;
  category: KnowledgeTopicCategory;
  ruleStatus: RuleStatus;
  statusNote: string;
  statusHistory: {
    current: string;
    amendments?: string;
    draftOrPending?: string;
    superseded?: string;
  };
  simpleExplanation: string;
  legalBackground: string;
  whoIsAffected: string[];
  applicability: string;
  regulatoryAuthority: string;
  documents: string[];
  procedures: string[];
  commonComplianceIssues: string[];
  faqs: { q: string; a: string }[];
  relatedServices: { pillarId: PillarId; slug: string; label: string }[];
  officialReferences: { name: string; url: string; note: string }[];
  audiences: AudienceSlug[];
  lastVerified: string;
}

export const KNOWLEDGE_AUDIENCES: AudienceTrack[] = [
  {
    slug: 'beginners',
    label: 'Beginners',
    title: 'Environmental Compliance Guide for Beginners',
    summary: 'Start here to understand India’s core environmental laws, CTE/CTO consents, waste rules, and reporting basics.',
    keyFocus: ['How Water, Air & EPA Acts fit together', 'SPCB vs CPCB roles', 'Core consent and waste terms'],
    priorityActions: ['Identify your industrial category', 'Check whether CTE/CTO applies', 'Save official CPCB/SPCB portal links'],
    recommendedTopicSlugs: ['indian-environmental-regulatory-framework', 'environment-protection-act', 'consent-to-establish', 'consent-to-operate'],
    recommendedServices: [{ pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'CTE & CTO Guide' }],
  },
  {
    slug: 'factory-owners',
    label: 'Factory Owners',
    title: 'Compliance Roadmap for Factory Owners',
    summary: 'Practical priorities for site consents, monitoring, hazardous waste manifests, and annual Form V filings.',
    keyFocus: ['Maintaining valid CTO without lapses', 'ETP/STP & stack performance', 'Annual returns & inspection readiness'],
    priorityActions: ['Audit consent conditions & expiry dates', 'Verify Form 4 & Form V filings', 'Confirm TSDF/CBWTF tie-ups'],
    recommendedTopicSlugs: ['consent-to-establish', 'consent-to-operate', 'hazardous-waste-rules', 'environmental-statements'],
    recommendedServices: [{ pillarId: 'pollution-control-services', slug: 'environmental-audit', label: 'Environmental Audit' }],
  },
  {
    slug: 'manufacturers',
    label: 'Manufacturers',
    title: 'Regulatory Guide for Manufacturers',
    summary: 'Navigating plant consents, emissions, process wastes, groundwater, and applicable EPR producer duties.',
    keyFocus: ['Air & water discharge compliance', 'Plastic/E-Waste/Battery/Tyre EPR applicability', 'Expansion CTE rules'],
    priorityActions: ['Verify Red/Orange/Green classification', 'Map packaging and product EPR duties', 'Schedule periodic stack & effluent tests'],
    recommendedTopicSlugs: ['air-act', 'water-act', 'plastic-waste-management-rules', 'e-waste-management-rules'],
    recommendedServices: [{ pillarId: 'epr-services', slug: 'plastic-epr', label: 'Plastic EPR' }],
  },
  {
    slug: 'importers',
    label: 'Importers',
    title: 'Compliance Guide for Importers',
    summary: 'Understanding EPR registration duties for imported plastic packaging, electronics, batteries, tyres, and used oil.',
    keyFocus: ['Import-triggered EPR obligations', 'HSN/weight recordkeeping', 'CPCB portal reconciliation'],
    priorityActions: ['Confirm whether imported goods trigger EPR', 'Compile customs/BOE weight data', 'Register on epr.cpcb.gov.in before import cycles'],
    recommendedTopicSlugs: ['plastic-waste-management-rules', 'e-waste-management-rules', 'battery-waste-management-rules', 'waste-tyre-epr-framework'],
    recommendedServices: [{ pillarId: 'epr-services', slug: 'e-waste-epr', label: 'E-Waste EPR' }],
  },
  {
    slug: 'brand-owners',
    label: 'Brand Owners',
    title: 'EPR & Packaging Guide for Brand Owners',
    summary: 'Plastic packaging categories, annual returns, recycling certificates, and avoiding non-compliant claims.',
    keyFocus: ['Category I–IV plastic packaging reporting', 'Distinguishing pure paper/glass vs laminated packs', 'Credit verification'],
    priorityActions: ['Audit packaging SKU weights', 'Register as Brand Owner on CPCB portal', 'Verify active PWP certificates'],
    recommendedTopicSlugs: ['plastic-waste-management-rules', 'solid-waste-management-rules', 'annual-returns-and-compliance-reporting'],
    recommendedServices: [{ pillarId: 'epr-services', slug: 'plastic-epr', label: 'Plastic EPR' }],
  },
  {
    slug: 'recyclers',
    label: 'Recyclers',
    title: 'Compliance Guide for Recyclers',
    summary: 'State CTO prerequisites, CPCB EPR portal registration, capacity verification, and audit trails.',
    keyFocus: ['Valid SPCB CTO & waste authorisation', 'Certificate generation discipline', 'Co-processing & output traceability'],
    priorityActions: ['Renew state CTO ahead of expiry', 'Align mass-balance logs with portal filings', 'Maintain dispatch/invoice records'],
    recommendedTopicSlugs: ['hazardous-waste-rules', 'plastic-waste-management-rules', 'e-waste-management-rules', 'battery-waste-management-rules'],
    recommendedServices: [{ pillarId: 'epr-services', slug: 'plastic-epr', label: 'EPR Services' }],
  },
  {
    slug: 'waste-processors',
    label: 'Waste Processors',
    title: 'Guide for Waste Processors & Facilities',
    summary: 'Operational rules covering MRF, composting, BMW, C&D, TSDF, and hazardous waste handling.',
    keyFocus: ['Segregation & processing standards', 'Form 10 / BMW Form IV reporting', 'Leachate & emission controls'],
    priorityActions: ['Verify site authorisation scope', 'Maintain daily operational logbooks', 'Schedule environmental monitoring'],
    recommendedTopicSlugs: ['solid-waste-management-rules', 'biomedical-waste-management-rules', 'construction-and-demolition-waste-rules', 'hazardous-waste-rules'],
    recommendedServices: [{ pillarId: 'swm-waste-management', slug: 'swm', label: 'SWM Services' }],
  },
  {
    slug: 'environmental-professionals',
    label: 'Environmental Professionals',
    title: 'Reference Hub for Environmental Professionals',
    summary: 'Structured statutory context across Acts, EIA/EC, standards, monitoring protocols, and annual reporting.',
    keyFocus: ['Amendment & rule-status distinctions', 'NAAQS, water & noise thresholds', 'Sampling & Form V accuracy'],
    priorityActions: ['Verify live MoEFCC/CPCB gazettes', 'Cross-check state-specific limits', 'Document QA/QC in monitoring reports'],
    recommendedTopicSlugs: ['eia-notification-and-procedures', 'air-quality-standards', 'water-quality-standards', 'environmental-monitoring-and-sampling'],
    recommendedServices: [{ pillarId: 'environmental-technical-services', slug: 'environmental-engineering', label: 'Environmental Engineering' }],
  },
];
