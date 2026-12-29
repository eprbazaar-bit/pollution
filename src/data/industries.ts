export interface IndustrySector {
  code: string;
  name: string;
  description: string;
  primaryRisks: string[];
  typicalApprovals: string[];
  relevantServices: string[];
}

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    code: '01',
    name: 'Pharmaceuticals & Bulk Drugs (API)',
    description: 'High-strength process effluents, VOCs, solvent recovery, and strict ZLD/CETP oversight.',
    primaryRisks: ['High COD/TDS effluent', 'Spent solvents & sludge', 'VOC & odour emissions'],
    typicalApprovals: ['CTE / CTO (Red Category)', 'Hazardous Waste Authorisation', 'EC (where triggered)'],
    relevantServices: ['spcb-cte-cto-consent', 'etp-stp-engineering', 'hazardous-waste-compliance'],
  },
  {
    code: '02',
    name: 'Textiles, Dyeing & Garment Processing',
    description: 'Colour-intensive dyeing effluents, boiler emissions, salt recovery, and ZLD compliance.',
    primaryRisks: ['Coloured high-TDS effluent', 'Boiler particulate matter', 'ETP chemical sludge'],
    typicalApprovals: ['CTE / CTO / RCO', 'ZLD / CETP compliance', 'Hazardous Waste Authorisation'],
    relevantServices: ['etp-stp-engineering', 'air-pollution-control', 'environmental-monitoring-testing'],
  },
  {
    code: '03',
    name: 'Steel, Foundries & Metal Fabrication',
    description: 'Furnace emissions, fugitive dust, induction/rolling mill noise, pickling liquor, and slag.',
    primaryRisks: ['Particulate stack emissions', 'Used oil & pickling acid', 'Slag & foundry sand'],
    typicalApprovals: ['CTE / CTO', 'Air APCD compliance', 'Hazardous Waste Authorisation'],
    relevantServices: ['air-pollution-control', 'hazardous-waste-compliance', 'spcb-cte-cto-consent'],
  },
  {
    code: '04',
    name: 'FMCG, Food Processing & Beverages',
    description: 'Organic-load wastewater, cold storage refrigerants, boiler stacks, and packaging EPR.',
    primaryRisks: ['High BOD wastewater', 'Plastic packaging waste', 'Boiler flue emissions'],
    typicalApprovals: ['CTE / CTO', 'Plastic Packaging EPR', 'ETP discharge norms'],
    relevantServices: ['epr-compliance-registration', 'etp-stp-engineering', 'spcb-cte-cto-consent'],
  },
  {
    code: '05',
    name: 'Hospitals, Clinics & Diagnostic Labs',
    description: 'Segregated infectious bio-medical waste, lab liquid pre-treatment, DG sets, and STPs.',
    primaryRisks: ['Improper BMW segregation', 'Infectious effluent discharge', 'DG set noise/emissions'],
    typicalApprovals: ['BMW Authorisation (Form II)', 'CTO (for bedded facilities)', 'Form IV annual return'],
    relevantServices: ['spcb-cte-cto-consent', 'etp-stp-engineering', 'environmental-monitoring-testing'],
  },
  {
    code: '06',
    name: 'Real Estate, IT Parks & Hospitality',
    description: 'Domestic sewage STPs, treated water reuse, Bulk Waste Generator SWM rules, and DG sets.',
    primaryRisks: ['STP odour/overflow', 'Wet waste landfilling', 'Construction dust & C&D waste'],
    typicalApprovals: ['CTE / CTO', 'EC (built-up thresholds)', 'BWG composting compliance'],
    relevantServices: ['etp-stp-engineering', 'environmental-monitoring-testing', 'spcb-cte-cto-consent'],
  },
  {
    code: '07',
    name: 'Electronics, Electricals & E-Waste',
    description: 'Manufacturing effluents, soldering fumes, battery/e-waste EPR registration, and recycling.',
    primaryRisks: ['E-Waste EPR shortfalls', 'Lead/heavy metal streams', 'Hazardous packaging residues'],
    typicalApprovals: ['E-Waste & Battery EPR', 'CTE / CTO', 'Hazardous Waste Authorisation'],
    relevantServices: ['epr-compliance-registration', 'hazardous-waste-compliance', 'spcb-cte-cto-consent'],
  },
  {
    code: '08',
    name: 'Chemicals, Paints & Petrochemicals',
    description: 'Complex hazardous streams, scrubbers/VOC control, secondary containment, and OCEMS.',
    primaryRisks: ['Toxic/flammable wastes', 'Acid/alkali mists', 'Groundwater contamination'],
    typicalApprovals: ['CTE / CCA / CTO', 'Hazardous Waste (Form 1)', 'EC (where applicable)'],
    relevantServices: ['hazardous-waste-compliance', 'air-pollution-control', 'etp-stp-engineering'],
  },
];
