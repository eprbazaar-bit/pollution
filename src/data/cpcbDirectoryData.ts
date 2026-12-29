import { BOARDS_LAST_VERIFIED, type CpcbPageData, type WbpcbSectionDetail } from './boardsTypes';

export const CPCB_INFO: CpcbPageData = {
  acronym: 'CPCB',
  fullName: 'Central Pollution Control Board',
  statutoryBasis:
    'Statutory organisation constituted in September 1974 under the Water (Prevention and Control of Pollution) Act, 1974; entrusted with functions under the Air Act, 1981; technical advisor to MoEFCC under the Environment (Protection) Act, 1986.',
  websiteUrl: 'https://cpcb.gov.in',
  websiteLabel: 'cpcb.gov.in',
  lastVerified: BOARDS_LAST_VERIFIED,
  summary:
    'India’s apex national pollution control body operating under MoEFCC. CPCB sets national standards, harmonises Red/Orange/Green/White industrial classification, operates centralised EPR portals, and coordinates all 28 SPCBs and 8 UT PCCs.',
  functions: [
    'Advise the Central Government on prevention, control, and abatement of water and air pollution.',
    'Coordinate State Pollution Control Boards (SPCBs) and UT PCCs with technical guidance.',
    'Set National Ambient Air Quality Standards (NAAQS) and sector effluent/emission limits.',
    'Maintain the harmonised Red/Orange/Green/White industrial classification.',
    'Administer centralised digital EPR portals (Common EPR Portal SSO and stream modules).',
    'Execute nationwide monitoring programmes (NAMP & NWMP) and OCEMS guidance.',
  ],
  regulatoryResponsibilities: [
    { title: 'Standard Setting & Guidelines', detail: 'Sector-specific discharge limits, ZLD assessment frameworks, CEMS/OCEMS protocols, and Rule 9 co-processing SOPs.' },
    { title: 'Centralised EPR Portals', detail: 'Operates epr.cpcb.gov.in (Single Sign-On) alongside Plastic, E-Waste, Battery, Tyre, Used Oil, and expanding Non-Ferrous Metal modules.' },
    { title: 'National Monitoring Networks', detail: 'Coordinates ambient air (CAAQMS/NAMP), river/groundwater quality, and continuous telemetry for 17-category industries.' },
    { title: 'Waste Oversight', detail: 'Technical SOPs for hazardous waste, CBWTFs, plastic waste processors, and legacy waste remediation.' },
  ],
  authorityDistinction: [
    { domain: 'CTE / CTO (State Consents)', primaryAuthority: 'Concerned SPCB / PCC', note: 'CPCB does NOT issue routine factory CTE or CTO consents in states or UTs.' },
    { domain: 'Centralised EPR Portals', primaryAuthority: 'CPCB (national/multi-state) & SPCBs (where notified)', note: 'Active portals run on epr.cpcb.gov.in and linked modules; underlying recycler CTOs stay with SPCBs/PCCs.' },
    { domain: 'Hazardous / BMW Authorisations', primaryAuthority: 'Concerned SPCB / PCC', note: 'Site-specific Form 1, Form II, manifests, and inspections rest with state boards.' },
    { domain: 'Environmental Clearance (EC)', primaryAuthority: 'MoEFCC (Cat A) / SEIAA (Cat B)', note: 'Separate from both CPCB EPR portals and SPCB consent orders.' },
  ],
  officialPortals: [
    { name: 'CPCB Official Website', url: 'https://cpcb.gov.in', category: 'Core Regulatory', status: 'Active', purpose: 'Guidelines, standards, notices, and SPCB/PCC directory.' },
    { name: 'CPCB Unified Common EPR Portal', url: 'https://epr.cpcb.gov.in', category: 'EPR Portal', status: 'Active (SSO)', purpose: 'Single Sign-On access across notified EPR modules.' },
    { name: 'Plastic Packaging EPR Portal', url: 'https://eprplastic.cpcb.gov.in', category: 'EPR Portal', status: 'Active / Migrating', purpose: 'PIBO & PWP registration, targets, credits, and returns.' },
    { name: 'E-Waste EPR Portal', url: 'https://ewaste2.cpcb.gov.in', category: 'EPR Portal', status: 'Active', purpose: 'Schedule I EEE & solar PV EPR compliance.' },
    { name: 'Battery Waste EPR Portal', url: 'https://eprbattery.cpcb.gov.in', category: 'EPR Portal', status: 'Active', purpose: 'Portable, automotive, industrial & EV battery EPR.' },
    { name: 'Waste Tyre EPR Portal', url: 'https://eprtyres.cpcb.gov.in', category: 'EPR Portal', status: 'Active', purpose: 'New/imported tyre obligations & recycler credits.' },
  ],
  keyGuidelines: [
    { title: 'Harmonised Red/Orange/Green/White Classification', reference: 'CPCB Categorisation Orders' },
    { title: 'National Ambient Air Quality Standards (NAAQS)', reference: 'G.S.R. 826(E), November 2009' },
    { title: 'OCEMS Technical Guidance', reference: '17 categories of highly polluting industries' },
    { title: 'Hazardous Waste Co-Processing SOPs', reference: 'Rule 9, HOWM Rules, 2016' },
  ],
  complianceProcedures: [
    { step: 'Identify Primary Authority', detail: 'Use CPCB portals for national EPR; use SPCB/PCC portals for site-level CTE/CTO and waste authorisations.' },
    { step: 'Verify Active Portal Routing', detail: 'Confirm live SSO migration notices on epr.cpcb.gov.in before registering.' },
    { step: 'Keep Underlying Consents Valid', detail: 'Recyclers and domestic manufacturers must hold valid state SPCB CTOs.' },
    { step: 'Reconcile Quantitative Data', detail: 'Align sales, imports, Form V, Form 4, and EPR return weights consistently.' },
  ],
  faqs: [
    { q: 'Does CPCB issue factory CTE or CTO consents?', a: 'No. Routine plant-level CTE and CTO consents are issued by the respective State Pollution Control Board (SPCB) or UT Pollution Control Committee (PCC).' },
    { q: 'What is epr.cpcb.gov.in?', a: 'CPCB’s Unified Common EPR Portal with Single Sign-On integrating multiple notified EPR compliance modules.' },
    { q: 'Does Pollution Consultants guarantee CPCB approval?', a: 'No. Final approvals, registrations, and inspections rest exclusively with CPCB and the competent statutory authority.' },
  ],
};

export const WBPCB_DEEP_DIVE: WbpcbSectionDetail[] = [
  { id: 'wb-cte', number: '01', title: 'Consent to Establish (CTE) in West Bengal', summary: 'Mandatory prior approval before site construction or machinery installation for Red, Orange, and Green category projects in West Bengal.', authority: 'WBPCB (via Silpa Sathi / WBOCMMS)', keyPoints: ['Required prior to new projects, expansions, or process changes.', 'Siting, land-use, water balance, and proposed ETP/STP/APCD plans reviewed.', 'Fees calculated on Gross Fixed Asset (GFA) slabs—verify on wbpcb.gov.in.'] },
  { id: 'wb-cto', number: '02', title: 'Consent to Operate (CTO) in West Bengal', summary: 'Operating permission before commencing commercial production or discharging effluents/emissions.', authority: 'WBPCB (Head Office & Regional Offices)', keyPoints: ['Verifies installed ETP/STP/APCD, chimney heights, and hazardous storage.', 'White category units follow intimation procedures where notified.'] },
  { id: 'wb-renewal', number: '03', title: 'Consent Renewal (CTO Renewal)', summary: 'Periodic renewal filed ahead of expiry to maintain continuous legal operation.', authority: 'WBPCB (via Silpa Sathi / WBOCMMS)', keyPoints: ['Requires previous CTO, lab reports, Form V, waste authorisations, and CA investment update.'] },
  { id: 'wb-amendments', number: '04', title: 'Consent Amendments & Modifications', summary: 'Formal filings for company name, ownership, product mix, fuel, boiler, DG set, or capacity changes.', authority: 'WBPCB', keyPoints: ['Update ROC/GST proofs, clean-fuel switches, or new APCD specs promptly.'] },
  { id: 'wb-hazardous', number: '05', title: 'Hazardous Waste Compliance (HOWM Rules)', summary: 'Authorisation (Form 1), secondary containment storage, Form 10 manifests, and annual Form 4 returns.', authority: 'WBPCB', keyPoints: ['Valid agreement with authorised TSDF or CPCB/WBPCB-authorised recycler required.'] },
  { id: 'wb-biomedical', number: '06', title: 'Bio-Medical Waste (BMW) Compliance', summary: 'Form II authorisation, CBWTF linkage, 4-bin segregation, and annual Form IV returns for healthcare units.', authority: 'WBPCB', keyPoints: ['Bedded hospitals typically require CTO alongside BMW authorisation.'] },
  { id: 'wb-epr', number: '07', title: 'EPR-Related Compliance in West Bengal', summary: 'PIBOs/recyclers file EPR on CPCB portals while WBPCB issues underlying state CTOs and enforces SUP bans.', authority: 'CPCB (EPR Portals) + WBPCB (State Verification)', keyPoints: ['National EPR filings route on epr.cpcb.gov.in; WBPCB verifies plant CTO eligibility.'] },
  { id: 'wb-air-water', number: '08', title: 'Air & Water Pollution Control', summary: 'Stack heights, APCDs, clean fuels, ETP/STP discharge standards, and flow metering across West Bengal.', authority: 'WBPCB', keyPoints: ['Clean-fuel and emission checks apply tightly in Kolkata, Howrah, Durgapur, Asansol, and Haldia.'] },
  { id: 'wb-monitoring', number: '09', title: 'Environmental Monitoring & Reporting', summary: 'Periodic ambient air, stack, ETP/STP water, noise tests, OCEMS (where directed), and Form V filings.', authority: 'WBPCB / Recognised Laboratories', keyPoints: ['Annual Environmental Statement (Form V) under Rule 14 reconciles financial-year loads.'] },
  { id: 'wb-industrial', number: '10', title: 'Industrial Belt Compliance Context', summary: 'Sector focus across Howrah, Kolkata, Haldia, Durgapur, Asansol, Kalyani, Dankuni, Sankrail, Dhulagarh, Uluberia, and Siliguri.', authority: 'WBPCB Head Office (Paribesh Bhawan) & Regional Offices', keyPoints: ['Howrah/Hooghly: foundries, rolling mills, engineering & logistics.', 'Haldia: petrochemicals & ports; Durgapur/Asansol: steel, sponge iron & power.', 'Kolkata/Salt Lake/New Town: IT, healthcare, hotels & real estate.'] },
  {
    id: 'wb-silpa-sathi',
    number: '11',
    title: 'Silpa Sathi Application Guidance (West Bengal Single Window)',
    summary: 'WBPCB consent and authorisation applications are routed through the official Silpa Sathi Single Window System integrated with WBOCMMS.',
    authority: 'Government of West Bengal — silpasathi.wb.gov.in & wbocmms.nic.in',
    portalNote: 'Always initiate new applications directly on https://www.silpasathi.wb.gov.in and verify updates on https://www.wbpcb.gov.in.',
    keyPoints: [
      'Register entity on silpasathi.wb.gov.in and complete the Common Application Form (CAF).',
      'Select the applicable WBPCB service (CTE, CTO, Renewal, Amendment, HWM, or BMW) connected to WBOCMMS.',
      'Upload clear PDF land deeds, site plans, PFDs, CA investment certificates, lab reports, and TSDF/CBWTF tie-ups.',
      'Pay fees exclusively via the official online e-payment gateway, track status, reply to scrutiny queries, and download certificates.',
    ],
  },
];
