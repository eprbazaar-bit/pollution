import type { PillarId } from './catalog';

export interface StateLocation {
  slug: string;
  stateName: string;
  boardCode: string;
  boardFullName: string;
  zone: 'East India' | 'West India' | 'South India' | 'North India';
  summary: string;
  regulatoryFocus: string[];
  keyIndustrialHubs: string[];
  servicesHighlighted: { pillarId: PillarId; slug: string; label: string }[];
}

export const STATE_LOCATIONS: StateLocation[] = [
  {
    slug: 'west-bengal',
    stateName: 'West Bengal',
    boardCode: 'WBPCB',
    boardFullName: 'West Bengal Pollution Control Board',
    zone: 'East India',
    summary:
      'Detailed environmental compliance and engineering coverage across Kolkata, Howrah, Haldia, Durgapur, Asansol, Kalyani, and Siliguri under WBPCB and Silpa Sathi.',
    regulatoryFocus: [
      'CTE, CTO, renewals, and amendments routed via Silpa Sathi / WBOCMMS',
      'Foundry, boiler, and chemical stack emission compliance in Howrah, Durgapur, and Haldia',
      'Bio-medical waste, hazardous waste, and STP compliance for urban healthcare & real estate',
    ],
    keyIndustrialHubs: ['Kolkata', 'Howrah', 'Dankuni', 'Sankrail', 'Dhulagarh', 'Uluberia', 'Haldia', 'Durgapur', 'Asansol', 'Kalyani', 'Siliguri', 'Salt Lake', 'New Town'],
    servicesHighlighted: [
      { pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'CTE & CTO (Silpa Sathi)' },
      { pillarId: 'swm-waste-management', slug: 'hazardous-waste', label: 'Hazardous Waste (WBPCB)' },
      { pillarId: 'swm-waste-management', slug: 'biomedical-waste', label: 'Bio-Medical Waste' },
      { pillarId: 'environmental-technical-services', slug: 'stack-monitoring', label: 'Stack & Air Monitoring' },
    ],
  },
  {
    slug: 'maharashtra',
    stateName: 'Maharashtra',
    boardCode: 'MPCB',
    boardFullName: 'Maharashtra Pollution Control Board',
    zone: 'West India',
    summary:
      'Environmental consultancy across Mumbai/MMR, Pune, Thane, Navi Mumbai, Tarapur, Aurangabad, Nashik, and Nagpur via ecmpcb.in.',
    regulatoryFocus: ['CTE/CTO/CCA filings and renewals on ecmpcb.in', 'MIDC CETP & CHWTSDF waste compliance', 'Plastic ban rules & CPCB Plastic EPR alignment'],
    keyIndustrialHubs: ['Mumbai', 'Navi Mumbai', 'Thane', 'Pune', 'Pimpri-Chinchwad', 'Tarapur', 'Taloja', 'Aurangabad', 'Nashik', 'Nagpur'],
    servicesHighlighted: [
      { pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'MPCB CTE & CTO' },
      { pillarId: 'epr-services', slug: 'plastic-epr', label: 'Plastic EPR Compliance' },
      { pillarId: 'swm-waste-management', slug: 'hazardous-waste', label: 'Hazardous Waste' },
      { pillarId: 'environmental-technical-services', slug: 'etp', label: 'ETP Engineering' },
    ],
  },
  {
    slug: 'gujarat',
    stateName: 'Gujarat',
    boardCode: 'GPCB',
    boardFullName: 'Gujarat Pollution Control Board',
    zone: 'West India',
    summary:
      'Support across Ahmedabad, Surat, Vadodara, Ankleshwar, Vapi, Dahej, Bharuch, and Rajkot aligned with GPCB XGN workflows.',
    regulatoryFocus: ['CTE & Consolidated Consent and Authorisation (CCA) on XGN', 'Environmental Audit Scheme compliance for notified sectors', 'GIDC CETP/TSDF and chemical waste manifest tracking'],
    keyIndustrialHubs: ['Ahmedabad', 'Vatva', 'Naroda', 'Ankleshwar', 'Vapi', 'Dahej', 'Bharuch', 'Surat', 'Vadodara', 'Rajkot'],
    servicesHighlighted: [
      { pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'GPCB CTE & CCA' },
      { pillarId: 'pollution-control-services', slug: 'environmental-audit', label: 'Environmental Audit' },
      { pillarId: 'swm-waste-management', slug: 'hazardous-waste', label: 'Hazardous Waste' },
      { pillarId: 'environmental-technical-services', slug: 'zld', label: 'ZLD Systems' },
    ],
  },
  {
    slug: 'delhi-ncr',
    stateName: 'Delhi NCR',
    boardCode: 'DPCC / HSPCB / UPPCB',
    boardFullName: 'Delhi Pollution Control Committee & NCR Boards',
    zone: 'North India',
    summary:
      'Consultancy covering NCT Delhi, Gurugram, Faridabad, Noida, Greater Noida, Ghaziabad, and Bhiwadi with CAQM clean-air awareness.',
    regulatoryFocus: ['DPCC/HSPCB/UPPCB consents in conforming industrial zones', 'CAQM approved-fuel and DG set emission rules', 'C&D dust control & GRAP compliance readiness'],
    keyIndustrialHubs: ['Okhla', 'Naraina', 'Bawana', 'Narela', 'Gurugram', 'Manesar', 'Faridabad', 'Noida', 'Greater Noida', 'Ghaziabad', 'Bhiwadi'],
    servicesHighlighted: [
      { pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'DPCC / NCR Consents' },
      { pillarId: 'epr-services', slug: 'e-waste-epr', label: 'E-Waste EPR' },
      { pillarId: 'environmental-technical-services', slug: 'ambient-air-monitoring', label: 'Air & DG Monitoring' },
      { pillarId: 'swm-waste-management', slug: 'cd-waste', label: 'C&D Waste Compliance' },
    ],
  },
  {
    slug: 'karnataka',
    stateName: 'Karnataka',
    boardCode: 'KSPCB',
    boardFullName: 'Karnataka State Pollution Control Board',
    zone: 'South India',
    summary:
      'Regulatory advisory for Bengaluru, Mysuru, Mangaluru, Hubballi-Dharwad, and Tumakuru aligned with KSPCB XGN.',
    regulatoryFocus: ['CFE/CFO filings and renewals via XGN Karnataka', 'STP treated-water reuse for IT parks and apartments', 'E-waste & hazardous waste compliance'],
    keyIndustrialHubs: ['Bengaluru', 'Peenya', 'Electronic City', 'Bommasandra', 'Whitefield', 'Mysuru', 'Mangaluru', 'Hubballi-Dharwad', 'Tumakuru'],
    servicesHighlighted: [
      { pillarId: 'environmental-technical-services', slug: 'stp', label: 'STP Engineering' },
      { pillarId: 'environmental-technical-services', slug: 'water-testing', label: 'Water Testing' },
      { pillarId: 'epr-services', slug: 'e-waste-epr', label: 'E-Waste EPR' },
      { pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'CFE & CFO' },
    ],
  },
  {
    slug: 'tamil-nadu',
    stateName: 'Tamil Nadu',
    boardCode: 'TNPCB',
    boardFullName: 'Tamil Nadu Pollution Control Board',
    zone: 'South India',
    summary:
      'Support across Chennai, Sriperumbudur, Hosur, Coimbatore, Tiruppur, Erode, Salem, and Thoothukudi on TNPCB OCMMS.',
    regulatoryFocus: ['CTE, CTO, and Renewal of Consent (RCO) on ocmms.tn.gov.in', 'ZLD enforcement for textile dyeing & leather clusters', 'OCEMS telemetry and hazardous waste tracking'],
    keyIndustrialHubs: ['Chennai', 'Sriperumbudur', 'Oragadam', 'Hosur', 'Coimbatore', 'Tiruppur', 'Erode', 'Salem', 'Thoothukudi'],
    servicesHighlighted: [
      { pillarId: 'environmental-technical-services', slug: 'zld', label: 'ZLD Engineering' },
      { pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'TNPCB CTE / CTO / RCO' },
      { pillarId: 'swm-waste-management', slug: 'hazardous-waste', label: 'Hazardous Waste' },
      { pillarId: 'environmental-technical-services', slug: 'wastewater-testing', label: 'Wastewater Testing' },
    ],
  },
  {
    slug: 'telangana',
    stateName: 'Telangana',
    boardCode: 'TGPCB',
    boardFullName: 'Telangana Pollution Control Board',
    zone: 'South India',
    summary:
      'Advisory for Hyderabad, Patancheru, Jeedimetla, Pashamylaram, and Warangal routed via TG-iPASS.',
    regulatoryFocus: ['CFE & CFO filings through TG-iPASS single window', 'Bulk-drug/pharma ZLD and CETP compliance', 'Hazardous waste manifests & Form V'],
    keyIndustrialHubs: ['Hyderabad', 'Patancheru', 'Jeedimetla', 'Pashamylaram', 'Genome Valley', 'Warangal', 'Ramagundam'],
    servicesHighlighted: [
      { pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'TGPCB CFE & CFO' },
      { pillarId: 'environmental-technical-services', slug: 'zld', label: 'Pharma ZLD' },
      { pillarId: 'swm-waste-management', slug: 'hazardous-waste', label: 'Hazardous Waste' },
      { pillarId: 'epr-services', slug: 'plastic-epr', label: 'Plastic EPR' },
    ],
  },
  {
    slug: 'andhra-pradesh',
    stateName: 'Andhra Pradesh',
    boardCode: 'APPCB',
    boardFullName: 'Andhra Pradesh Pollution Control Board',
    zone: 'South India',
    summary:
      'Compliance coverage across Visakhapatnam, Sri City, Nellore, Vijayawada, Guntur, and Kakinada via APOCMMS.',
    regulatoryFocus: ['CFE & CFO via AP Single Desk / APOCMMS', 'Pharma, port, and chemical effluent compliance', 'Hazardous & bio-medical waste authorisations'],
    keyIndustrialHubs: ['Visakhapatnam', 'Parawada', 'Sri City', 'Nellore', 'Vijayawada', 'Kakinada', 'Guntur'],
    servicesHighlighted: [
      { pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'APPCB CFE & CFO' },
      { pillarId: 'environmental-technical-services', slug: 'etp', label: 'ETP Engineering' },
      { pillarId: 'swm-waste-management', slug: 'hazardous-waste', label: 'Hazardous Waste' },
      { pillarId: 'environmental-technical-services', slug: 'stack-monitoring', label: 'Stack Monitoring' },
    ],
  },
  {
    slug: 'uttar-pradesh',
    stateName: 'Uttar Pradesh',
    boardCode: 'UPPCB',
    boardFullName: 'Uttar Pradesh Pollution Control Board',
    zone: 'North India',
    summary:
      'Support across Noida, Ghaziabad, Kanpur, Lucknow, Agra (TTZ), Meerut, and Varanasi through Nivesh Mitra.',
    regulatoryFocus: ['CTE/CTO routed via Nivesh Mitra single window', 'CAQM air-quality norms in western UP NCR', 'CETP/ZLD compliance for leather, paper, and sugar units'],
    keyIndustrialHubs: ['Noida', 'Greater Noida', 'Ghaziabad', 'Kanpur', 'Lucknow', 'Agra', 'Meerut', 'Varanasi', 'Moradabad'],
    servicesHighlighted: [
      { pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'UPPCB via Nivesh Mitra' },
      { pillarId: 'epr-services', slug: 'e-waste-epr', label: 'E-Waste EPR' },
      { pillarId: 'environmental-technical-services', slug: 'etp', label: 'ETP & CETP' },
      { pillarId: 'environmental-technical-services', slug: 'ambient-air-monitoring', label: 'Air Monitoring' },
    ],
  },
  {
    slug: 'rajasthan',
    stateName: 'Rajasthan',
    boardCode: 'RSPCB',
    boardFullName: 'Rajasthan State Pollution Control Board',
    zone: 'North India',
    summary:
      'Coverage across Jaipur, Bhiwadi, Neemrana, Jodhpur, Pali, Balotra, Bhilwara, Kota, and Udaipur via Rajasthan SSO.',
    regulatoryFocus: ['Online CTE/CTO through Rajasthan SSO portal', 'Textile ZLD/CETP compliance in Pali/Balotra/Bhilwara', 'CAQM fuel compliance in Bhiwadi/Alwar NCR'],
    keyIndustrialHubs: ['Jaipur', 'Bhiwadi', 'Neemrana', 'Jodhpur', 'Pali', 'Balotra', 'Bhilwara', 'Kota', 'Udaipur'],
    servicesHighlighted: [
      { pillarId: 'environmental-technical-services', slug: 'zld', label: 'Textile ZLD' },
      { pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'RSPCB CTE & CTO' },
      { pillarId: 'swm-waste-management', slug: 'industrial-waste', label: 'Industrial Waste' },
      { pillarId: 'environmental-technical-services', slug: 'stack-monitoring', label: 'Stack Monitoring' },
    ],
  },
  {
    slug: 'odisha',
    stateName: 'Odisha',
    boardCode: 'OSPCB',
    boardFullName: 'Odisha State Pollution Control Board',
    zone: 'East India',
    summary:
      'Advisory for Bhubaneswar, Cuttack, Kalinganagar, Angul-Talcher, Jharsuguda, Rourkela, and Paradip on odocmms.nic.in.',
    regulatoryFocus: ['CTE/CTO filings via Odisha OCMMS', 'Fly ash, slag & heavy-industry dust compliance', 'OCEMS & CAAQMS continuous monitoring'],
    keyIndustrialHubs: ['Bhubaneswar', 'Cuttack', 'Kalinganagar', 'Angul', 'Talcher', 'Jharsuguda', 'Rourkela', 'Paradip'],
    servicesHighlighted: [
      { pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'OSPCB CTE & CTO' },
      { pillarId: 'swm-waste-management', slug: 'industrial-waste', label: 'Industrial & Ash Waste' },
      { pillarId: 'environmental-technical-services', slug: 'stack-monitoring', label: 'Stack Monitoring' },
      { pillarId: 'pollution-control-services', slug: 'environmental-statements', label: 'Form V Reporting' },
    ],
  },
  {
    slug: 'punjab',
    stateName: 'Punjab',
    boardCode: 'PPCB',
    boardFullName: 'Punjab Pollution Control Board',
    zone: 'North India',
    summary:
      'Support across Ludhiana, Jalandhar, Amritsar, Mandi Gobindgarh, Mohali, and Patiala on pbocmms.nic.in.',
    regulatoryFocus: ['Online CTE/CTO via Punjab OCMMS', 'Furnace/boiler APCD & stack compliance', 'Dyeing/electroplating CETP & hazardous sludge manifests'],
    keyIndustrialHubs: ['Ludhiana', 'Mandi Gobindgarh', 'Jalandhar', 'Amritsar', 'Mohali', 'Patiala', 'Bathinda'],
    servicesHighlighted: [
      { pillarId: 'pollution-control-services', slug: 'cte-and-cto', label: 'PPCB CTE & CTO' },
      { pillarId: 'environmental-technical-services', slug: 'etp', label: 'ETP / CETP' },
      { pillarId: 'environmental-technical-services', slug: 'stack-monitoring', label: 'Stack Monitoring' },
      { pillarId: 'swm-waste-management', slug: 'hazardous-waste', label: 'Hazardous Waste' },
    ],
  },
];

export function getLocationBySlug(slug: string): StateLocation | undefined {
  return STATE_LOCATIONS.find((l) => l.slug === slug);
}
