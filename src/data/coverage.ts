export interface CoverageRegion {
  zone: string;
  states: string[];
  regulatoryContext: string;
  coordinationScope: string;
}

export const COVERAGE_REGIONS: CoverageRegion[] = [
  {
    zone: 'East & North-East India',
    states: [
      'West Bengal',
      'Odisha',
      'Bihar',
      'Jharkhand',
      'Assam',
      'Sikkim',
      'Meghalaya',
      'Manipur',
      'Mizoram',
      'Nagaland',
      'Tripura',
      'Arunachal Pradesh',
      'Andaman & Nicobar Islands',
    ],
    regulatoryContext:
      'Strong operational depth across WBPCB (Silpa Sathi / WBOCMMS), OSPCB, BSPCB, JSPCB, and PCBA—supporting steel, foundries, petrochemicals, coal/power, food processing, tea, and healthcare.',
    coordinationScope: 'Consent filings, Silpa Sathi guidance, ETP/STP/APCD engineering, waste & EPR.',
  },
  {
    zone: 'West & Central India',
    states: [
      'Maharashtra',
      'Gujarat',
      'Goa',
      'Madhya Pradesh',
      'Chhattisgarh',
      'Dadra & Nagar Haveli and Daman & Diu',
    ],
    regulatoryContext:
      'Digital dossier alignment with MPCB (ecmpcb.in), GPCB (XGN), GSPCB, MPPCB, CECB, and PCC DNH & DD across chemicals, pharma, textiles, packaging, cement, and industrial estates.',
    coordinationScope: 'CTE/CCA/CTO, hazardous waste manifests, co-processing, EPR & Form V.',
  },
  {
    zone: 'South India',
    states: [
      'Karnataka',
      'Tamil Nadu',
      'Telangana',
      'Andhra Pradesh',
      'Kerala',
      'Puducherry',
      'Lakshadweep',
    ],
    regulatoryContext:
      'Structured support for KSPCB (XGN), TNPCB (OCMMS), TGPCB (TG-iPASS), APPCB (APOCMMS), KSPCB Kerala, PPCC, and LPCC across pharma/API, IT/real estate, textiles, auto, and ports.',
    coordinationScope: 'CFE/CFO/RCO, ZLD/STP engineering, E-Waste/Battery EPR & monitoring.',
  },
  {
    zone: 'North India',
    states: [
      'Delhi (NCT)',
      'Haryana',
      'Uttar Pradesh',
      'Rajasthan',
      'Punjab',
      'Uttarakhand',
      'Himachal Pradesh',
      'Chandigarh',
      'Jammu & Kashmir',
      'Ladakh',
    ],
    regulatoryContext:
      'Aligned with DPCC, HSPCB, UPPCB (Nivesh Mitra), RSPCB (SSO), PPCB, UKPCB, HPSPCB, CPCC, JKPCC, and LPCC—including CAQM clean-fuel & GRAP awareness in NCR districts.',
    coordinationScope: 'Consents, NCR fuel/DG advisory, EPR portal coordination, testing & audits.',
  },
];
