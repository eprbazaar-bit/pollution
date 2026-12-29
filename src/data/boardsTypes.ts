export type BoardKind = 'state' | 'ut';

export type BoardRegion =
  | 'North'
  | 'West'
  | 'South'
  | 'East'
  | 'Central'
  | 'North-East'
  | 'Islands';

export interface BoardPortalLink {
  label: string;
  url: string;
  note: string;
}

export interface PollutionBoardRecord {
  slug: string;
  name: string;
  acronym: string;
  jurisdiction: string;
  kind: BoardKind;
  region: BoardRegion;
  hqCity: string;
  websiteUrl: string;
  websiteLabel: string;
  portalUrl: string;
  portalLabel: string;
  additionalPortals?: BoardPortalLink[];
  summary: string;
  authorityDistinction: string;
  consentServices: string[];
  authorizationServices: string[];
  eprResponsibilities: string;
  wasteRequirements: string[];
  monitoringRequirements: string;
  officialNotificationsNote: string;
  industrialContext: string;
  locationSlug?: string;
  faqs: { q: string; a: string }[];
  relatedServices: { to: string; label: string; category: string }[];
  lastVerified: string;
}

export interface CpcbPortalEntry {
  name: string;
  url: string;
  category: 'Core Regulatory' | 'EPR Portal' | 'Monitoring / Standards';
  status: string;
  purpose: string;
}

export interface CpcbPageData {
  acronym: string;
  fullName: string;
  statutoryBasis: string;
  websiteUrl: string;
  websiteLabel: string;
  lastVerified: string;
  summary: string;
  functions: string[];
  regulatoryResponsibilities: { title: string; detail: string }[];
  authorityDistinction: { domain: string; primaryAuthority: string; note: string }[];
  officialPortals: CpcbPortalEntry[];
  keyGuidelines: { title: string; reference: string }[];
  complianceProcedures: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

export interface WbpcbSectionDetail {
  id: string;
  number: string;
  title: string;
  summary: string;
  authority: string;
  keyPoints: string[];
  portalNote?: string;
}

export const BOARDS_LAST_VERIFIED = 'December 2026';
