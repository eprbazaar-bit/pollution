import { buildGeoNode, type GeoNode } from './geoTypes';

function wbNode(
  slug: string,
  name: string,
  level: GeoNode['level'],
  parentSlug: string,
  summary: string,
  industrialInfo: string,
  keyIndustries: string[],
  localClusters: string[]
): GeoNode {
  return buildGeoNode({
    slug,
    name,
    level,
    parentSlug,
    stateSlug: 'west-bengal',
    stateName: 'West Bengal',
    region: 'East',
    boardSlug: 'west-bengal',
    boardAcronym: 'WBPCB',
    boardName: 'West Bengal Pollution Control Board',
    summary,
    industrialInfo,
    keyIndustries,
    localClusters,
    applicableServices: [
      { to: '/pollution-control-services/cte-and-cto', label: 'WBPCB CTE & CTO (Silpa Sathi)', category: 'Approvals' },
      { to: '/cpcb-spcb-wbpcb/west-bengal', label: 'WBPCB Compliance Guide', category: 'Directory' },
      { to: '/swm-waste-management/categories/hazardous-waste', label: 'Hazardous Waste', category: 'Waste' },
      { to: '/environmental-technical-services/stack-monitoring', label: 'Stack & Water Testing', category: 'Technical' },
    ],
  });
}

export const GEO_WEST_BENGAL: GeoNode[] = [
  // Districts
  wbNode('kolkata-district', 'Kolkata District', 'district', 'west-bengal', 'Capital urban district of West Bengal regulated by WBPCB across commercial, healthcare, hospitality, and light-industrial belts.', 'Dense mix of hospitals, hotels, commercial complexes, printing, leather-adjacent clusters, and urban MSMEs.', ['Healthcare & Hospitals', 'Hospitality & Real Estate', 'Commercial & IT', 'Light Manufacturing'], ['Taratala–Behala', 'Kasba Industrial Estate', 'Park Circus / Ballygunge']),
  wbNode('howrah-district', 'Howrah District', 'district', 'west-bengal', 'West Bengal’s historic engineering, foundry, logistics, and manufacturing district on the western bank of the Hooghly.', 'Major WBPCB focus on stack emissions, cupola/induction furnaces, galvanising, plastics, and industrial parks along NH-16/NH-19.', ['Foundries & Castings', 'Rolling Mills & Steel', 'Plastics & Rubber', 'Warehousing & Logistics'], ['Sankrail Industrial Park', 'Dhulagarh', 'Uluberia', 'Liluah']),
  wbNode('hooghly-district', 'Hooghly District', 'district', 'west-bengal', 'Industrial-agricultural corridor linking Kolkata and Burdwan along NH-19, home to Dankuni and Serampore.', 'Warehousing, food processing, beverages, jute, textiles, and logistics hubs.', ['Food & Beverages', 'Warehousing & Cold Storage', 'Jute & Textiles', 'Engineering'], ['Dankuni', 'Serampore', 'Rishra']),
  wbNode('north-24-parganas-district', 'North 24 Parganas District', 'district', 'west-bengal', 'Major metropolitan district enclosing Salt Lake (Bidhannagar), New Town (Rajarhat), and Barrackpore industrial belt.', 'IT/ITES campuses, residential townships, hospitals, engineering, and food/pharma manufacturing.', ['IT Parks & Real Estate', 'Healthcare', 'Engineering & Defence', 'FMCG'], ['Salt Lake Sector V', 'New Town', 'Barrackpore']),
  wbNode('south-24-parganas-district', 'South 24 Parganas District', 'district', 'west-bengal', 'Southern Kolkata fringe hosting Bantala Leather Complex and Budge Budge riverfront industries.', 'Leather tanning (CETP-linked), edible oil, chemicals, petroleum depots, and real estate.', ['Leather & Tanneries', 'Petroleum & Chemicals', 'Food & Edible Oil'], ['Bantala Leather Complex', 'Budge Budge']),
  wbNode('purba-medinipur-district', 'Purba Medinipur District', 'district', 'west-bengal', 'Coastal industrial district anchored by Haldia port, petrochemicals, fertilisers, and chemical plants.', 'Stringent effluent, hazardous waste, TSDF, and OCEMS compliance requirements under WBPCB.', ['Petrochemicals & Refineries', 'Ports & Chemicals', 'Fertilisers', 'Edible Oil'], ['Haldia Industrial Complex']),
  wbNode('paschim-bardhaman-district', 'Paschim Bardhaman District', 'district', 'west-bengal', 'Heavy industrial heartland of West Bengal anchored by Durgapur and Asansol–Raniganj.', 'Integrated steel, sponge iron, ferro-alloys, thermal power, coke, and refractory clusters.', ['Steel & Sponge Iron', 'Thermal Power & Fly Ash', 'Coal & Coke', 'Refractories'], ['Durgapur', 'Asansol']),
  wbNode('nadia-district', 'Nadia District', 'district', 'west-bengal', 'Industrial-educational district north of Kolkata anchored by Kalyani Industrial Estate.', 'Pharmaceuticals, food/meat processing, brewing, plastics, packaging, and MSME manufacturing.', ['Pharmaceuticals', 'Packaging & Plastics', 'Food & Beverages'], ['Kalyani Industrial Estate']),
  wbNode('darjeeling-district', 'Darjeeling District', 'district', 'west-bengal', 'North Bengal district encompassing Siliguri commercial hub and hill tea/tourism belts.', 'Tea processing, bottling, hospitality, hospitals, warehousing, and food processing.', ['Tea Processing', 'Hospitality & Tourism', 'Healthcare', 'Food & Bottling'], ['Siliguri', 'Matigara']),

  // Cities & Towns
  wbNode('kolkata', 'Kolkata', 'city', 'kolkata-district', 'West Bengal’s capital and eastern India’s commercial, healthcare, IT, and manufacturing gateway.', 'High demand for WBPCB CTE/CTO (Silpa Sathi), hospital BMW authorisation, hotel/mall STPs, DG compliance, and EPR brand-owner registrations.', ['IT & Commercial', 'Hospitals & Diagnostics', 'Hotels & Real Estate', 'Food, Printing & Packaging'], ['Salt Lake Sector V', 'New Town', 'Kasba', 'Taratala']),
  wbNode('howrah', 'Howrah', 'city', 'howrah-district', 'Major engineering, foundry, steel fabrication, and industrial-park hub directly west of Kolkata.', 'Intensive air/stack emission monitoring, APCD retrofits, hazardous waste, and Silpa Sathi CTE/CTO filings.', ['Foundries & Forgings', 'Steel Rolling Mills', 'Galvanising & Electroplating', 'Plastics & Rubber'], ['Sankrail', 'Dhulagarh', 'Uluberia', 'Liluah', 'Shibpur']),
  wbNode('dankuni', 'Dankuni', 'city', 'hooghly-district', 'Fast-growing industrial, dairy, beverage, and warehousing town at the NH-19/NH-16 junction.', 'Strong presence of logistics parks, food/dairy plants, cold storages, and MSME manufacturing requiring WBPCB consents and STPs.', ['Warehousing & Logistics', 'Dairy & Food Processing', 'Beverages & Cold Chain'], ['Dankuni Industrial Belt']),
  wbNode('uluberia', 'Uluberia', 'city', 'howrah-district', 'Industrial town on NH-16 in Howrah district hosting growth centres, rolling mills, and agro/packaging units.', 'Growing hub for steel, plastics, rubber, food processing, and logistics requiring CTE/CTO and stack/effluent control.', ['Steel & Alloys', 'Plastics & Packaging', 'Rubber & Engineering'], ['Uluberia Industrial Growth Centre']),
  wbNode('haldia', 'Haldia', 'city', 'purba-medinipur-district', 'Major port and petrochemical city in southern West Bengal hosting heavy chemical and fertiliser industries.', 'High scrutiny for ETP/ZLD discharge, hazardous waste TSDF disposal, VOC/scrubber systems, and OCEMS connectivity.', ['Petrochemicals', 'Chemicals & Fertilisers', 'Edible Oil & Ports'], ['Haldia Industrial Complex']),
  wbNode('durgapur', 'Durgapur', 'city', 'paschim-bardhaman-district', 'Planned steel, power, and engineering city in Paschim Bardhaman with multiple industrial estates.', 'Key focus on particulate matter stack control, fly ash utilisation, slag handling, and Form V reporting.', ['Integrated Steel', 'Sponge Iron & Ferro-Alloys', 'Thermal Power', 'Cement & Refractories'], ['Durgapur Steel & Industrial Belt']),
  wbNode('asansol', 'Asansol', 'city', 'paschim-bardhaman-district', 'Major industrial and coal-belt city in western West Bengal covering Burnpur, Kulti, and Raniganj corridor.', 'Steel plants, coal/coke industries, brick kilns, and hospitals requiring strict air and waste compliance.', ['Steel & Alloys', 'Coal & Coke', 'Refractories', 'Healthcare'], ['Burnpur-Asansol Belt']),
  wbNode('kalyani', 'Kalyani', 'city', 'nadia-district', 'Planned industrial and institutional town north of Kolkata with diverse WBIDC-supported manufacturing units.', 'Pharmaceuticals, food/meat processing, brewing, plastics, packaging, and biomedical institutions.', ['Pharmaceuticals', 'Food & Beverages', 'Plastics & Packaging', 'Healthcare'], ['Kalyani Industrial Estate']),
  wbNode('siliguri', 'Siliguri', 'city', 'darjeeling-district', 'Commercial, logistics, and hospitality gateway to North Bengal, Sikkim, and Northeast India.', 'Tea blending/processing, hospitals, hotels, cold storages, bottling, and warehousing.', ['Tea & Food Processing', 'Hospitality & Retail', 'Healthcare', 'Logistics'], ['Matigara', 'Dabgram-Fulbari']),

  // Industrial Estates & Parks
  wbNode('sankrail', 'Sankrail Industrial Park', 'industrial-area', 'howrah-district', 'Major WBIDC-promoted industrial park in Howrah housing food, pharma, packaging, engineering, and consumer-goods plants.', 'High concentration of Orange and Green/Red category manufacturing units requiring Silpa Sathi CTE/CTO, ETP/STP, and EPR alignment.', ['Food & Beverages', 'Pharmaceuticals', 'Packaging & Plastics', 'Engineering'], ['Sankrail Food Park', 'Kandua Belt']),
  wbNode('dhulagarh', 'Dhulagarh Industrial & Logistics Park', 'industrial-area', 'howrah-district', 'Strategic NH-16 manufacturing and warehousing hub in Howrah supporting FMCG, logistics, plastics, and food units.', 'Consistent need for CTE/CTO, STP/DG consent compliance, plastic waste/EPR, and fire/environmental audits.', ['FMCG & Warehousing', 'Food Processing', 'Plastics & Packaging', 'Light Engineering'], ['Dhulagarh Truck Terminal & Park']),
  wbNode('uluberia-growth-centre', 'Uluberia Industrial Growth Centre', 'industrial-area', 'uluberia', 'Planned industrial zone in Uluberia supporting steel, engineering, plastics, and packaging units.', 'Routine WBPCB CTE/CTO renewals, APCD stack testing, and hazardous/industrial waste tracking.', ['Engineering & Steel', 'Packaging', 'Chemical Blending'], ['Uluberia NH-16 Corridor']),
  wbNode('haldia-industrial-complex', 'Haldia Industrial Complex', 'industrial-area', 'haldia', 'Coastal petrochemical, refinery, fertiliser, and port-industrial cluster in Purba Medinipur.', 'Heavy regulatory focus on OCEMS, hazardous manifests, TSDF linkage, ETP performance, and Environmental Audits.', ['Petrochemicals & Polymers', 'Fertilisers', 'Edible Oil & Chemicals'], ['Haldia Dock Complex']),
  wbNode('durgapur-industrial-belt', 'Durgapur Steel & Industrial Belt', 'industrial-area', 'durgapur', 'Heavy-industry corridor hosting integrated steel, sponge iron, ferro-alloys, captive power, and cement grinding units.', 'Continuous stack PM monitoring, ESP/bag-filter optimisation, fly ash compliance, and Form V filings.', ['Steel & Alloys', 'Captive Power', 'Cement & Refractories'], ['Angadpur', 'Bamunara', 'Waria']),
  wbNode('kalyani-industrial-estate', 'Kalyani Industrial Estate', 'industrial-area', 'kalyani', 'Established WBIDC industrial estate supporting pharma, beverages, plastics, food, and engineering industries.', 'ETP discharge checks, hazardous waste manifests, boiler stack monitoring, and Plastic EPR filings.', ['Pharma & Chemicals', 'Food & Beverages', 'Plastics & Engineering'], ['Kalyani Phase I–III']),
  wbNode('bantala-leather-complex', 'Calcutta Leather Complex (Bantala)', 'industrial-area', 'south-24-parganas-district', 'Major integrated leather tanning and leather-goods manufacturing complex east of Kolkata with CETP infrastructure.', 'Focus on chrome-bearing effluent pre-treatment, CETP inlet standards, hazardous sludge, and odour control.', ['Leather Tanneries', 'Footwear & Leather Goods', 'IT SEZ Zone'], ['Bantala CETP Zone']),
  wbNode('kasba-industrial-estate', 'Kasba Industrial Estate', 'industrial-area', 'kolkata', 'Established urban industrial estate inside Kolkata supporting printing, packaging, pharmaceuticals, and light engineering.', 'Regular CTO renewals, DG noise/emissions, solvent/hazardous waste, and urban STP/ETP checks.', ['Printing & Packaging', 'Light Engineering', 'Pharmaceuticals'], ['Kasba Phase I–II']),
  wbNode('taratala-behala', 'Taratala–Behala Industrial Belt', 'industrial-area', 'kolkata', 'Classic south-west Kolkata industrial corridor hosting consumer goods, paints, batteries, packaging, and workshops.', 'Consents, renewals, hazardous waste, battery/e-waste compliance, and effluent/stack monitoring.', ['Consumer Goods & FMCG', 'Paints & Chemicals', 'Packaging & Batteries'], ['Taratala', 'Brace Bridge']),

  // Localities & Surrounding Areas
  wbNode('salt-lake', 'Salt Lake (Bidhannagar & Sector V)', 'locality', 'north-24-parganas-district', 'Planned eastern Kolkata township and Sector V IT/ITES hub home to corporate offices, hospitals, hotels, and WBPCB HQ.', 'High demand for STP treated-water reuse, DG set emission/noise monitoring, e-waste disposal, and BWG solid waste rules.', ['IT/ITES Campuses', 'Hospitals & Clinics', 'Hotels & Commercial Malls'], ['Sector V', 'Salt Lake Sectors I–III']),
  wbNode('new-town', 'New Town (Rajarhat)', 'locality', 'north-24-parganas-district', 'Modern planned township east of Salt Lake featuring large residential complexes, IT campuses, hospitals, and malls.', 'Bulk Waste Generator (BWG) composting, STP compliance, EC half-yearly reports, and C&D waste controls.', ['Real Estate Townships', 'IT Parks', 'Hospitality & Healthcare'], ['Action Areas I–III', 'Eco Park Corridor']),
  wbNode('liluah', 'Liluah', 'locality', 'howrah', 'Industrial suburb north of Howrah known for rolling mills, metal workshops, railways support, and warehouses.', 'Focus on air/stack control, scrap/hazardous waste, noise limits, and WBPCB consent renewals.', ['Metal Workshops', 'Rolling Mills', 'Warehousing'], ['Liluah–Belur Belt']),
  wbNode('shibpur', 'Shibpur', 'locality', 'howrah', 'Riverfront locality in Howrah with engineering units, logistics, commercial establishments, and healthcare.', 'Urban consent management, STP/grease-trap compliance, and BMW authorisations.', ['Engineering', 'Logistics', 'Healthcare'], ['Shibpur–Andul Road']),
  wbNode('matigara', 'Matigara', 'locality', 'siliguri', 'Fast-expanding commercial, retail, hospitality, and industrial fringe of Siliguri along NH-31/Asian Highway.', 'Hotels, malls, healthcare, bottling, and light manufacturing consents under WBPCB.', ['Retail & Hospitality', 'Food & Bottling', 'Healthcare'], ['Matigara–Uttorayon']),
];
