import { BOARDS_LAST_VERIFIED, type BoardKind, type BoardRegion, type PollutionBoardRecord } from './boardsTypes';

export interface BoardSeed {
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
  industrialContext: string;
  locationSlug?: string;
  extraPortal?: { label: string; url: string; note: string };
}

export function buildBoard(s: BoardSeed): PollutionBoardRecord {
  return {
    slug: s.slug,
    name: s.name,
    acronym: s.acronym,
    jurisdiction: s.jurisdiction,
    kind: s.kind,
    region: s.region,
    hqCity: s.hqCity,
    websiteUrl: s.websiteUrl,
    websiteLabel: s.websiteLabel,
    portalUrl: s.portalUrl,
    portalLabel: s.portalLabel,
    additionalPortals: s.extraPortal ? [s.extraPortal] : undefined,
    summary: `${s.name} (${s.acronym}) administers environmental consents, waste authorisations, monitoring oversight, and statutory compliance across the ${s.jurisdiction}.`,
    authorityDistinction: `${s.acronym} issues local CTE, CTO, and site-level waste authorisations within the ${s.jurisdiction}. National EPR portals run under CPCB (epr.cpcb.gov.in), and Environmental Clearances belong to MoEFCC/SEIAA.`,
    consentServices: [
      `Consent to Establish (CTE / CFE) for new units and expansions via ${s.portalLabel}`,
      `Consent to Operate (CTO / CFO) and periodic renewals across Red, Orange & Green categories`,
      `Amendments for capacity, fuel, product mix, or ownership updates`,
    ],
    authorizationServices: [
      'Hazardous Waste Authorisation (Form 1), manifests (Form 10) & Form 4 returns',
      'Bio-Medical Waste Authorisation (Form II) & annual Form IV returns',
      'State verification & CTO prerequisites for recyclers and waste processors',
    ],
    eprResponsibilities: `National EPR filings for Plastic Packaging, E-Waste, Battery, Waste Tyre, Used Oil, and expanding Non-Ferrous Metals route through CPCB portals (epr.cpcb.gov.in). ${s.acronym} verifies underlying state/UT CTOs for recyclers and enforces local Single-Use Plastic rules.`,
    wasteRequirements: [
      'Authorised TSDF / recycler tie-ups for hazardous and industrial wastes',
      'CBWTF linkage and 4-bin segregation for healthcare facilities',
      'Annual Environmental Statement (Form V), Form 4 & Form IV filings',
    ],
    monitoringRequirements: `Periodic ambient air, stack emission, ETP/STP outlet water, and noise monitoring per active consent conditions; OCEMS connectivity where mandated for 17-category or high-discharge units.`,
    officialNotificationsNote: `Verify active fee slabs, single-window routing, and regulatory circulars directly on ${s.websiteLabel} and ${s.portalLabel}.`,
    industrialContext: s.industrialContext,
    locationSlug: s.locationSlug,
    faqs: [
      { q: `Which portal is used for ${s.acronym} consents?`, a: `Consent and authorisation filings route through ${s.portalLabel} (${s.portalUrl}), with notices hosted on ${s.websiteLabel}.` },
      { q: `Does CPCB issue CTE/CTO in the ${s.jurisdiction}?`, a: `No. ${s.acronym} is the issuing authority for local CTE, CTO, and site-level waste authorisations; CPCB administers national standards and centralised EPR portals.` },
    ],
    relatedServices: [
      { to: '/pollution-control-services/cte-and-cto', label: 'CTE & CTO Consultancy', category: 'Approvals' },
      { to: '/locations', label: 'Locations – India', category: 'Geography' },
      { to: '/epr-services', label: 'EPR Services Hub', category: 'EPR' },
    ],
    lastVerified: BOARDS_LAST_VERIFIED,
  };
}

export const BOARDS_PART_1: PollutionBoardRecord[] = [
  buildBoard({ slug: 'andhra-pradesh', name: 'Andhra Pradesh Pollution Control Board', acronym: 'APPCB', jurisdiction: 'State of Andhra Pradesh', kind: 'state', region: 'South', hqCity: 'Vijayawada', websiteUrl: 'https://pcb.ap.gov.in', websiteLabel: 'pcb.ap.gov.in', portalUrl: 'https://apocmms.nic.in', portalLabel: 'APOCMMS', extraPortal: { label: 'AP Single Desk', url: 'https://www.apindustries.gov.in', note: 'Single-window industrial clearance portal.' }, industrialContext: 'Visakhapatnam, Parawada, Sri City, Nellore, Vijayawada, Guntur & Kakinada.', locationSlug: 'andhra-pradesh' }),
  buildBoard({ slug: 'arunachal-pradesh', name: 'Arunachal Pradesh State Pollution Control Board', acronym: 'APSPCB', jurisdiction: 'State of Arunachal Pradesh', kind: 'state', region: 'North-East', hqCity: 'Itanagar', websiteUrl: 'https://apspcb.net', websiteLabel: 'apspcb.net', portalUrl: 'https://apspcb.net', portalLabel: 'APSPCB Portal', industrialContext: 'Itanagar, Naharlagun, Pasighat & Banderdewa — agro-processing, hospitality, healthcare & hydropower.' }),
  buildBoard({ slug: 'assam', name: 'Pollution Control Board, Assam', acronym: 'PCBA', jurisdiction: 'State of Assam', kind: 'state', region: 'North-East', hqCity: 'Guwahati', websiteUrl: 'https://www.pcbassam.org', websiteLabel: 'pcbassam.org', portalUrl: 'https://asocmms.nic.in', portalLabel: 'Assam OCMMS', industrialContext: 'Guwahati, Dibrugarh, Digboi, Silchar & Bongaigaon — oil/gas, tea, cement & FMCG.' }),
  buildBoard({ slug: 'bihar', name: 'Bihar State Pollution Control Board', acronym: 'BSPCB', jurisdiction: 'State of Bihar', kind: 'state', region: 'East', hqCity: 'Patna', websiteUrl: 'http://bspcb.bihar.gov.in', websiteLabel: 'bspcb.bihar.gov.in', portalUrl: 'https://bhocmms.nic.in', portalLabel: 'Bihar OCMMS', industrialContext: 'Patna, Hajipur, Bihta, Barauni & Muzaffarpur — ethanol, food processing, brick kilns & healthcare.' }),
  buildBoard({ slug: 'chhattisgarh', name: 'Chhattisgarh Environment Conservation Board', acronym: 'CECB', jurisdiction: 'State of Chhattisgarh', kind: 'state', region: 'Central', hqCity: 'Nava Raipur Atal Nagar', websiteUrl: 'https://cecb.cg.gov.in', websiteLabel: 'cecb.cg.gov.in', portalUrl: 'https://cgocmms.nic.in', portalLabel: 'Chhattisgarh OCMMS', industrialContext: 'Raipur, Bhilai, Korba, Bilaspur & Raigarh — steel, sponge iron, thermal power & cement.' }),
  buildBoard({ slug: 'goa', name: 'Goa State Pollution Control Board', acronym: 'GSPCB', jurisdiction: 'State of Goa', kind: 'state', region: 'West', hqCity: 'Saligao, Bardez', websiteUrl: 'https://goaspcb.gov.in', websiteLabel: 'goaspcb.gov.in', portalUrl: 'https://goaocmms.nic.in', portalLabel: 'Goa OCMMS', industrialContext: 'Verna, Margao, Kundaim & Pissurlem — pharma, hospitality, marine & beverages.' }),
  buildBoard({ slug: 'gujarat', name: 'Gujarat Pollution Control Board', acronym: 'GPCB', jurisdiction: 'State of Gujarat', kind: 'state', region: 'West', hqCity: 'Gandhinagar', websiteUrl: 'https://gpcb.gujarat.gov.in', websiteLabel: 'gpcb.gujarat.gov.in', portalUrl: 'https://gpcbxgn.gujarat.gov.in', portalLabel: 'GPCB XGN', industrialContext: 'Ahmedabad, Ankleshwar, Vapi, Dahej, Bharuch, Surat, Vadodara & Rajkot.', locationSlug: 'gujarat' }),
  buildBoard({ slug: 'haryana', name: 'Haryana State Pollution Control Board', acronym: 'HSPCB', jurisdiction: 'State of Haryana', kind: 'state', region: 'North', hqCity: 'Panchkula', websiteUrl: 'https://hspcb.gov.in', websiteLabel: 'hspcb.gov.in', portalUrl: 'https://hrocmms.nic.in', portalLabel: 'Haryana OCMMS', industrialContext: 'Gurugram, Manesar, Faridabad, Panipat, Sonipat & Bawal (CAQM NCR directions apply).' }),
  buildBoard({ slug: 'himachal-pradesh', name: 'Himachal Pradesh State Pollution Control Board', acronym: 'HPSPCB', jurisdiction: 'State of Himachal Pradesh', kind: 'state', region: 'North', hqCity: 'Shimla', websiteUrl: 'http://hppcb.nic.in', websiteLabel: 'hppcb.nic.in', portalUrl: 'https://hpocmms.nic.in', portalLabel: 'HP OCMMS', industrialContext: 'Baddi-Barotiwala-Nalagarh (BBN), Paonta Sahib, Kala Amb & Parwanoo — pharma & FMCG.' }),
  buildBoard({ slug: 'jharkhand', name: 'Jharkhand State Pollution Control Board', acronym: 'JSPCB', jurisdiction: 'State of Jharkhand', kind: 'state', region: 'East', hqCity: 'Ranchi', websiteUrl: 'https://jspcb.org.in', websiteLabel: 'jspcb.org.in', portalUrl: 'https://jhkocmms.nic.in/OCMMS/', portalLabel: 'Jharkhand OCMMS', extraPortal: { label: 'Advantage Jharkhand', url: 'https://advantage.jharkhand.gov.in', note: 'Single-window portal for new industry registrations.' }, industrialContext: 'Jamshedpur, Bokaro, Dhanbad, Ranchi & Ramgarh — steel, coal washeries & minerals.' }),
  buildBoard({ slug: 'karnataka', name: 'Karnataka State Pollution Control Board', acronym: 'KSPCB', jurisdiction: 'State of Karnataka', kind: 'state', region: 'South', hqCity: 'Bengaluru', websiteUrl: 'https://kspcb.karnataka.gov.in', websiteLabel: 'kspcb.karnataka.gov.in', portalUrl: 'https://xgn.karnataka.gov.in', portalLabel: 'KSPCB XGN', industrialContext: 'Bengaluru (Peenya, Electronic City, Whitefield), Mysuru, Mangaluru & Tumakuru.', locationSlug: 'karnataka' }),
  buildBoard({ slug: 'kerala', name: 'Kerala State Pollution Control Board', acronym: 'KSPCB (Kerala)', jurisdiction: 'State of Kerala', kind: 'state', region: 'South', hqCity: 'Thiruvananthapuram', websiteUrl: 'https://kspcb.kerala.gov.in', websiteLabel: 'kspcb.kerala.gov.in', portalUrl: 'https://keralapcbonline.com', portalLabel: 'Kerala PCB Online', extraPortal: { label: 'Kerala OCMMS', url: 'https://krocmms.nic.in', note: 'Parallel/legacy OCMMS workflows.' }, industrialContext: 'Kochi (Eloor-Edayar), Kozhikode, Thrissur, Palakkad & Kollam.' }),
  buildBoard({ slug: 'madhya-pradesh', name: 'Madhya Pradesh Pollution Control Board', acronym: 'MPPCB', jurisdiction: 'State of Madhya Pradesh', kind: 'state', region: 'Central', hqCity: 'Bhopal', websiteUrl: 'https://mppcb.mp.gov.in', websiteLabel: 'mppcb.mp.gov.in', portalUrl: 'https://www.mponline.gov.in', portalLabel: 'MPOnline / MPPCB', industrialContext: 'Pithampur, Mandideep, Dewas, Gwalior, Satna & Singrauli.' }),
  buildBoard({ slug: 'maharashtra', name: 'Maharashtra Pollution Control Board', acronym: 'MPCB', jurisdiction: 'State of Maharashtra', kind: 'state', region: 'West', hqCity: 'Mumbai', websiteUrl: 'https://www.mpcb.gov.in', websiteLabel: 'mpcb.gov.in', portalUrl: 'https://ecmpcb.in', portalLabel: 'EC-MPCB Portal', industrialContext: 'Mumbai, Navi Mumbai, Thane, Tarapur, Pune, Aurangabad, Nashik & Nagpur.', locationSlug: 'maharashtra' }),
  buildBoard({ slug: 'manipur', name: 'Manipur Pollution Control Board', acronym: 'MPCB (Manipur)', jurisdiction: 'State of Manipur', kind: 'state', region: 'North-East', hqCity: 'Imphal', websiteUrl: 'https://manipcb.nic.in', websiteLabel: 'manipcb.nic.in', portalUrl: 'https://manipcb.nic.in', portalLabel: 'MPCB Manipur', industrialContext: 'Imphal valley MSMEs, healthcare, hospitality & agro-processing.' }),
  buildBoard({ slug: 'meghalaya', name: 'Meghalaya State Pollution Control Board', acronym: 'MSPCB', jurisdiction: 'State of Meghalaya', kind: 'state', region: 'North-East', hqCity: 'Shillong', websiteUrl: 'https://megspcb.gov.in', websiteLabel: 'megspcb.gov.in', portalUrl: 'https://megspcb.gov.in', portalLabel: 'MSPCB Portal', industrialContext: 'Shillong, Byrnihat & Jaintia Hills — cement, ferro-alloys & hospitality.' }),
  buildBoard({ slug: 'mizoram', name: 'Mizoram Pollution Control Board', acronym: 'MPCB (Mizoram)', jurisdiction: 'State of Mizoram', kind: 'state', region: 'North-East', hqCity: 'Aizawl', websiteUrl: 'https://mpcb.mizoram.gov.in', websiteLabel: 'mpcb.mizoram.gov.in', portalUrl: 'https://mpcb.mizoram.gov.in', portalLabel: 'MPCB Mizoram', industrialContext: 'Aizawl, Lunglei & Kolasib — healthcare, hospitality & small enterprises.' }),
  buildBoard({ slug: 'nagaland', name: 'Nagaland Pollution Control Board', acronym: 'NPCB', jurisdiction: 'State of Nagaland', kind: 'state', region: 'North-East', hqCity: 'Dimapur', websiteUrl: 'https://npcb.nagaland.gov.in', websiteLabel: 'npcb.nagaland.gov.in', portalUrl: 'https://npcb.nagaland.gov.in', portalLabel: 'NPCB Portal', industrialContext: 'Dimapur, Kohima & Mokokchung — agro-processing, healthcare & brick kilns.' }),
];
