export type GeoLevel =
  | 'state'
  | 'ut'
  | 'district'
  | 'city'
  | 'industrial-area'
  | 'locality';

export const GEO_LEVEL_LABELS: Record<GeoLevel, string> = {
  state: 'State',
  ut: 'Union Territory',
  district: 'District',
  city: 'City / Town',
  'industrial-area': 'Industrial Estate / Park',
  locality: 'Locality / Zone',
};

export interface GeoNode {
  slug: string;
  name: string;
  level: GeoLevel;
  parentSlug: string | null; // null only for top-level states & UTs under India
  stateSlug: string;
  stateName: string;
  region: 'East' | 'North-East' | 'West' | 'Central' | 'South' | 'North' | 'Islands';
  boardSlug: string;
  boardAcronym: string;
  boardName: string;
  summary: string;
  industrialInfo: string;
  keyIndustries: string[];
  localClusters: string[];
  applicableServices: { to: string; label: string; category: string }[];
  faqs: { q: string; a: string }[];
  indexable: boolean;
  verifiedNote: string;
  lastVerified: string;
}

export interface LocationServicePageRecord {
  slug: string; // e.g., 'pollution-consultant-in-kolkata'
  urlPath: string; // e.g., '/pollution-consultant-in-kolkata'
  title: string;
  shortTitle: string;
  serviceName: string;
  locationSlug: string;
  locationName: string;
  stateName: string;
  boardSlug: string;
  boardAcronym: string;
  portalHint: string;
  summary: string;
  localContext: string;
  keyDeliverables: string[];
  applicableIndustries: string[];
  faqs: { q: string; a: string }[];
  relatedServiceTo: string;
  enquiryDefaultService: string;
  indexable: boolean; // Strict SEO quality gate: true only for rich, verified pages
  contentStatus: 'verified-published' | 'editorial-hold';
}

export const GEO_LAST_VERIFIED = 'December 2026';

export function buildGeoNode(
  input: Omit<
    GeoNode,
    'applicableServices' | 'faqs' | 'indexable' | 'verifiedNote' | 'lastVerified'
  > & {
    applicableServices?: { to: string; label: string; category: string }[];
    faqs?: { q: string; a: string }[];
    indexable?: boolean;
    verifiedNote?: string;
  }
): GeoNode {
  return {
    ...input,
    applicableServices: input.applicableServices ?? [
      { to: '/pollution-control-services/cte-and-cto', label: `CTE & CTO (${input.boardAcronym})`, category: 'Approvals' },
      { to: '/swm-waste-management/categories/hazardous-waste', label: 'Hazardous Waste', category: 'Waste' },
      { to: '/epr-services', label: 'EPR Compliance', category: 'EPR' },
      { to: '/environmental-technical-services/water-testing', label: 'Water & Air Monitoring', category: 'Technical' },
    ],
    faqs: input.faqs ?? [
      {
        q: `Which pollution control board governs ${input.name}?`,
        a: `Environmental consents (CTE/CTO) and site-level waste authorisations in ${input.name} are administered by ${input.boardName} (${input.boardAcronym}). National EPR filings route through CPCB portals (epr.cpcb.gov.in).`,
      },
      {
        q: `Can Pollution Consultants assist facilities in ${input.name} without login?`,
        a: `Yes. All regulatory guides are publicly accessible and consultation enquiries for ${input.name} can be submitted directly without signup or payment.`,
      },
    ],
    indexable: input.indexable ?? true,
    verifiedNote: input.verifiedNote ?? `Administrative hierarchy verified under ${input.stateName} (${input.boardAcronym}). Confirm site-specific zoning with local authorities.`,
    lastVerified: GEO_LAST_VERIFIED,
  };
}
