import { buildGeoNode, type GeoNode } from './geoTypes';

function stNode(
  slug: string,
  name: string,
  level: GeoNode['level'],
  parentSlug: string,
  stateSlug: string,
  stateName: string,
  region: GeoNode['region'],
  boardSlug: string,
  boardAcronym: string,
  boardName: string,
  summary: string,
  keyIndustries: string[],
  localClusters: string[]
): GeoNode {
  return buildGeoNode({
    slug,
    name,
    level,
    parentSlug,
    stateSlug,
    stateName,
    region,
    boardSlug,
    boardAcronym,
    boardName,
    summary,
    industrialInfo: `Key manufacturing, infrastructure, and commercial activity regulated under ${boardAcronym} with national EPR modules handled on CPCB portals.`,
    keyIndustries,
    localClusters,
  });
}

export const GEO_INDIA_HUBS: GeoNode[] = [
  // Gujarat
  stNode('ahmedabad-district', 'Ahmedabad District', 'district', 'gujarat', 'gujarat', 'Gujarat', 'West', 'gujarat', 'GPCB', 'Gujarat Pollution Control Board', 'Major Gujarat industrial and commercial district with dense GIDC chemical, textile, and engineering estates.', ['Chemicals & Dyes', 'Textiles', 'Pharmaceuticals', 'Engineering'], ['Vatva GIDC', 'Naroda GIDC', 'Changodar']),
  stNode('ahmedabad', 'Ahmedabad', 'city', 'ahmedabad-district', 'gujarat', 'Gujarat', 'West', 'gujarat', 'GPCB', 'Gujarat Pollution Control Board', 'Commercial and industrial capital of Gujarat covering Vatva, Naroda, Odhav, and Sanand corridors via GPCB XGN.', ['Chemicals & Dyes', 'Pharma & Textiles', 'Auto (Sanand)', 'Real Estate'], ['Vatva GIDC', 'Naroda GIDC', 'Sanand']),
  stNode('vatva-gidc', 'Vatva GIDC', 'industrial-area', 'ahmedabad', 'gujarat', 'Gujarat', 'West', 'gujarat', 'GPCB', 'Gujarat Pollution Control Board', 'Established chemical, dye, intermediate, and engineering estate in Ahmedabad served by CETP/TSDF infrastructure.', ['Dyes & Intermediates', 'Chemicals', 'Engineering'], ['Vatva Phases I–IV']),
  stNode('ankleshwar-gidc', 'Ankleshwar GIDC', 'industrial-area', 'gujarat', 'gujarat', 'Gujarat', 'West', 'gujarat', 'GPCB', 'Gujarat Pollution Control Board', 'One of India’s largest chemical and pharmaceutical manufacturing estates regulated under strict GPCB CCA & audit rules.', ['Chemicals & APIs', 'Pesticides & Dyes', 'Pharmaceuticals'], ['Ankleshwar CETP Zone', 'Panoli']),
  stNode('vapi-gidc', 'Vapi GIDC', 'industrial-area', 'gujarat', 'gujarat', 'Gujarat', 'West', 'gujarat', 'GPCB', 'Gujarat Pollution Control Board', 'Dense chemical, paper, packaging, and pharmaceutical hub in southern Gujarat.', ['Chemicals', 'Paper & Packaging', 'Pharmaceuticals'], ['Vapi Phases I–IV']),
  stNode('surat', 'Surat', 'city', 'gujarat', 'gujarat', 'Gujarat', 'West', 'gujarat', 'GPCB', 'Gujarat Pollution Control Board', 'Leading textile dyeing, petrochemical (Hazira), and diamond/engineering hub in Gujarat.', ['Textiles & Dyeing', 'Petrochemicals', 'Engineering'], ['Sachin GIDC', 'Pandesara', 'Hazira']),

  // Maharashtra
  stNode('mumbai-city-district', 'Mumbai & MMR', 'district', 'maharashtra', 'maharashtra', 'Maharashtra', 'West', 'maharashtra', 'MPCB', 'Maharashtra Pollution Control Board', 'Financial, commercial, healthcare, and industrial metropolitan region spanning Mumbai, Thane, and Navi Mumbai.', ['Commercial & Real Estate', 'Chemicals & Pharma', 'Healthcare', 'EPR Brand Owners'], ['MIDC Andheri', 'TTC Navi Mumbai', 'Taloja MIDC']),
  stNode('mumbai', 'Mumbai', 'city', 'mumbai-city-district', 'maharashtra', 'Maharashtra', 'West', 'maharashtra', 'MPCB', 'Maharashtra Pollution Control Board', 'India’s commercial capital—major hub for MPCB consents, corporate EPR filings, waste management, STPs, and hospitals.', ['Corporate / EPR Brand Owners', 'Real Estate & Hospitality', 'Hospitals', 'Light Industry'], ['Andheri MIDC', 'BKC', 'Lower Parel']),
  stNode('taloja-midc', 'Taloja MIDC', 'industrial-area', 'mumbai-city-district', 'maharashtra', 'Maharashtra', 'West', 'maharashtra', 'MPCB', 'Maharashtra Pollution Control Board', 'Major chemical, pharmaceutical, and engineering MIDC estate in Navi Mumbai/Raigad belt.', ['Chemicals & Pharma', 'Steel & Engineering', 'Food Processing'], ['Taloja CETP Zone']),
  stNode('pune', 'Pune', 'city', 'maharashtra', 'maharashtra', 'Maharashtra', 'West', 'maharashtra', 'MPCB', 'Maharashtra Pollution Control Board', 'Automotive, IT, engineering, and pharma hub spanning Pimpri-Chinchwad, Chakan, Ranjangaon, and Hinjewadi.', ['Automotive', 'IT & Real Estate', 'Pharmaceuticals', 'Engineering'], ['Chakan MIDC', 'Pimpri-Chinchwad', 'Ranjangaon']),
  stNode('tarapur-midc', 'Tarapur MIDC', 'industrial-area', 'maharashtra', 'maharashtra', 'Maharashtra', 'West', 'maharashtra', 'MPCB', 'Maharashtra Pollution Control Board', 'High-density chemical, bulk-drug, and textile industrial estate in Palghar district.', ['Bulk Drugs & Chemicals', 'Textiles', 'Steel'], ['Tarapur CETP']),

  // Tamil Nadu
  stNode('chennai-district', 'Chennai District', 'district', 'tamil-nadu', 'tamil-nadu', 'Tamil Nadu', 'South', 'tamil-nadu', 'TNPCB', 'Tamil Nadu Pollution Control Board', 'Major southern manufacturing, IT, port, and healthcare district regulated via TNPCB OCMMS.', ['Automotive & Electronics', 'IT & Real Estate', 'Healthcare', 'Ports'], ['Ambattur', 'Guindy', 'Sriperumbudur']),
  stNode('chennai', 'Chennai', 'city', 'chennai-district', 'tamil-nadu', 'Tamil Nadu', 'South', 'tamil-nadu', 'TNPCB', 'Tamil Nadu Pollution Control Board', 'Automotive, electronics, SaaS/IT, healthcare, and industrial hub in Tamil Nadu.', ['Automotive', 'Electronics', 'IT Parks & Hospitals', 'Chemicals'], ['Ambattur Industrial Estate', 'Guindy', 'Oragadam']),
  stNode('sriperumbudur', 'Sriperumbudur–Oragadam', 'industrial-area', 'chennai-district', 'tamil-nadu', 'Tamil Nadu', 'South', 'tamil-nadu', 'TNPCB', 'Tamil Nadu Pollution Control Board', 'Premier SIPCOT automotive and electronics manufacturing corridor near Chennai.', ['Automotive OEMs', 'Electronics Manufacturing', 'Aerospace & Engineering'], ['Oragadam SIPCOT', 'Irungattukottai']),
  stNode('tiruppur', 'Tiruppur', 'city', 'tamil-nadu', 'tamil-nadu', 'Tamil Nadu', 'South', 'tamil-nadu', 'TNPCB', 'Tamil Nadu Pollution Control Board', 'India’s knitwear and textile dyeing capital known for strict ZLD and CETP enforcement.', ['Textiles & Knitwear', 'Dyeing & Bleaching (ZLD)'], ['Tiruppur CETP Clusters']),

  // Karnataka
  stNode('bengaluru-urban-district', 'Bengaluru Urban District', 'district', 'karnataka', 'karnataka', 'Karnataka', 'South', 'karnataka', 'KSPCB', 'Karnataka State Pollution Control Board', 'Technology, real estate, biotech, and industrial district regulated by KSPCB XGN.', ['IT Parks & Apartments', 'Aerospace & Electronics', 'Pharmaceuticals'], ['Peenya', 'Electronic City', 'Whitefield']),
  stNode('bengaluru', 'Bengaluru', 'city', 'bengaluru-urban-district', 'karnataka', 'Karnataka', 'South', 'karnataka', 'KSPCB', 'Karnataka State Pollution Control Board', 'High demand for KSPCB CFE/CFO, STP reuse engineering, water testing, and E-Waste EPR across Bengaluru.', ['IT/ITES & Real Estate', 'Electronics & E-Waste', 'Aerospace', 'Biotech & Pharma'], ['Peenya', 'Electronic City', 'Bommasandra', 'Whitefield']),
  stNode('peenya-industrial-area', 'Peenya Industrial Area', 'industrial-area', 'bengaluru', 'karnataka', 'Karnataka', 'South', 'karnataka', 'KSPCB', 'Karnataka State Pollution Control Board', 'One of South Asia’s largest industrial estates spanning engineering, electroplating, plastics, and pharma.', ['Precision Engineering', 'Electroplating', 'Plastics & Textiles'], ['Peenya Stages I–IV']),
  stNode('electronic-city', 'Electronic City', 'locality', 'bengaluru', 'karnataka', 'Karnataka', 'South', 'karnataka', 'KSPCB', 'Karnataka State Pollution Control Board', 'Major IT, electronics, and R&D campus zone requiring STP reuse, DG compliance, and E-Waste management.', ['IT/ITES', 'Electronics', 'Hospitals & Campuses'], ['Phase I & Phase II']),

  // Telangana
  stNode('hyderabad', 'Hyderabad', 'city', 'telangana', 'telangana', 'Telangana', 'South', 'telangana', 'TGPCB', 'Telangana Pollution Control Board', 'Pharma, bulk-drug, biotech, IT, and real estate hub routed through TG-iPASS.', ['Pharmaceuticals & APIs', 'IT & Real Estate', 'Biotech & R&D'], ['Patancheru', 'Jeedimetla', 'Genome Valley']),
  stNode('patancheru', 'Patancheru–Pashamylaram', 'industrial-area', 'hyderabad', 'telangana', 'Telangana', 'South', 'telangana', 'TGPCB', 'Telangana Pollution Control Board', 'Major bulk-drug, pharma, and chemical industrial cluster subject to strict ZLD/CETP and OCEMS norms.', ['Bulk Drugs & APIs', 'Chemicals', 'Packaging'], ['Patancheru IDA', 'Pashamylaram']),

  // Haryana & Uttar Pradesh & Delhi (NCR)
  stNode('gurugram', 'Gurugram', 'city', 'haryana', 'haryana', 'Haryana', 'North', 'haryana', 'HSPCB', 'Haryana State Pollution Control Board', 'NCR automotive, IT, warehousing, and real estate hub subject to HSPCB & CAQM directions.', ['Automotive', 'IT & Real Estate', 'Warehousing', 'Corporate EPR'], ['IMT Manesar', 'Udyog Vihar']),
  stNode('imt-manesar', 'IMT Manesar', 'industrial-area', 'gurugram', 'haryana', 'Haryana', 'North', 'haryana', 'HSPCB', 'Haryana State Pollution Control Board', 'Modern automotive, component, electronics, and FMCG estate in Gurugram district.', ['Automotive OEMs', 'Electronics', 'FMCG'], ['Manesar Sectors 1–8']),
  stNode('noida', 'Noida', 'city', 'uttar-pradesh', 'uttar-pradesh', 'Uttar Pradesh', 'North', 'uttar-pradesh', 'UPPCB', 'Uttar Pradesh Pollution Control Board', 'Electronics, IT, real estate, and manufacturing city in NCR routed via Nivesh Mitra (CAQM norms apply).', ['Electronics & Mobile Mfg', 'IT & Real Estate', 'Packaging & FMCG'], ['Noida Phases I–III', 'Greater Noida']),
  stNode('kanpur', 'Kanpur', 'city', 'uttar-pradesh', 'uttar-pradesh', 'Uttar Pradesh', 'North', 'uttar-pradesh', 'UPPCB', 'Uttar Pradesh Pollution Control Board', 'Historic leather, textile, and engineering city with strict Ganga-basin CETP/ZLD oversight.', ['Leather Tanneries', 'Textiles', 'Chemicals & Engineering'], ['Jajmau', 'Panki']),
  stNode('okhla-industrial-area', 'Okhla Industrial Area', 'industrial-area', 'delhi', 'delhi', 'Delhi (NCT)', 'North', 'delhi', 'DPCC', 'Delhi Pollution Control Committee', 'Conforming industrial estate in South Delhi covering printing, electronics, garments, and corporate offices.', ['Electronics & Printing', 'Garments', 'Corporate & Healthcare'], ['Okhla Phases I–III']),

  // Rajasthan, Odisha, Jharkhand & Remaining Key Hubs
  stNode('bhiwadi', 'Bhiwadi', 'industrial-area', 'rajasthan', 'rajasthan', 'Rajasthan', 'North', 'rajasthan', 'RSPCB', 'Rajasthan State Pollution Control Board', 'NCR border manufacturing hub in Alwar district subject to RSPCB and CAQM fuel/emission rules.', ['Automotive & Engineering', 'Chemicals & Pharma', 'Steel & Ceramics'], ['RIICO Bhiwadi', 'Khushkhera', 'Neemrana']),
  stNode('jaipur', 'Jaipur', 'city', 'rajasthan', 'rajasthan', 'Rajasthan', 'North', 'rajasthan', 'RSPCB', 'Rajasthan State Pollution Control Board', 'Commercial, hospitality, textile, stone, and engineering hub regulated via Rajasthan SSO.', ['Hospitality & Heritage', 'Textiles', 'Engineering & IT'], ['Sitapura', 'VKI Area']),
  stNode('kalinganagar', 'Kalinganagar', 'industrial-area', 'odisha', 'odisha', 'Odisha', 'East', 'odisha', 'OSPCB', 'Odisha State Pollution Control Board', 'Major integrated steel and heavy engineering corridor in Jajpur district, Odisha.', ['Integrated Steel', 'Ferro-Alloys', 'Captive Power'], ['Kalinganagar Phase I–II']),
  stNode('bhubaneswar', 'Bhubaneswar', 'city', 'odisha', 'odisha', 'Odisha', 'East', 'odisha', 'OSPCB', 'Odisha State Pollution Control Board', 'Capital city covering IT parks, hospitals, commercial real estate, and Mancheswar Industrial Estate.', ['IT & Real Estate', 'Healthcare', 'Food & Light Mfg'], ['Mancheswar', 'Chandaka']),
  stNode('jamshedpur', 'Jamshedpur', 'city', 'jharkhand', 'jharkhand', 'Jharkhand', 'East', 'jharkhand', 'JSPCB', 'Jharkhand State Pollution Control Board', 'India’s premier steel and automotive industrial city spanning Jamshedpur and Adityapur.', ['Steel & Alloys', 'Automotive Components', 'Engineering'], ['Adityapur Industrial Area']),
  stNode('visakhapatnam', 'Visakhapatnam', 'city', 'andhra-pradesh', 'andhra-pradesh', 'Andhra Pradesh', 'South', 'andhra-pradesh', 'APPCB', 'Andhra Pradesh Pollution Control Board', 'Major port, pharma (Parawada), steel, and petrochemical hub in Andhra Pradesh.', ['Pharma & APIs', 'Ports & Steel', 'Petrochemicals'], ['Parawada Pharma City', 'Gajuwaka']),
  stNode('ludhiana', 'Ludhiana', 'city', 'punjab', 'punjab', 'Punjab', 'North', 'punjab', 'PPCB', 'Punjab Pollution Control Board', 'Northern textile, dyeing, bicycle, auto-parts, and electroplating industrial hub.', ['Textiles & Dyeing', 'Auto Parts & Electroplating', 'Steel Furnaces'], ['Focal Point', 'Tajpur Road']),
  stNode('pithampur', 'Pithampur', 'industrial-area', 'madhya-pradesh', 'madhya-pradesh', 'Madhya Pradesh', 'Central', 'madhya-pradesh', 'MPPCB', 'Madhya Pradesh Pollution Control Board', 'Premier automotive and pharmaceutical industrial area near Indore.', ['Pharmaceuticals', 'Automotive', 'Packaging'], ['Pithampur Sectors I–III']),
  stNode('raipur', 'Raipur', 'city', 'chhattisgarh', 'chhattisgarh', 'Chhattisgarh', 'Central', 'chhattisgarh', 'CECB', 'Chhattisgarh Environment Conservation Board', 'Industrial capital of Chhattisgarh surrounded by Urla and Siltara steel/power estates.', ['Steel & Sponge Iron', 'Power & Fly Ash', 'Rice Mills'], ['Urla', 'Siltara']),
  stNode('kochi', 'Kochi', 'city', 'kerala', 'kerala', 'Kerala', 'South', 'kerala', 'KSPCB (Kerala)', 'Kerala State Pollution Control Board', 'Port, petrochemical (Eloor-Edayar), seafood, IT, and healthcare hub of Kerala.', ['Petrochemicals', 'Seafood & Spices', 'IT & Healthcare'], ['Eloor-Edayar', 'Kakkanad']),
  stNode('baddi', 'Baddi (BBN)', 'industrial-area', 'himachal-pradesh', 'himachal-pradesh', 'Himachal Pradesh', 'North', 'himachal-pradesh', 'HPSPCB', 'Himachal Pradesh State Pollution Control Board', 'Major pharmaceutical and FMCG manufacturing hub in Solan district.', ['Pharmaceuticals', 'FMCG & Cosmetics', 'Packaging'], ['Baddi', 'Barotiwala', 'Nalagarh']),
  stNode('sidcul-haridwar', 'SIDCUL Haridwar', 'industrial-area', 'uttarakhand', 'uttarakhand', 'Uttarakhand', 'North', 'uttarakhand', 'UKPCB', 'Uttarakhand Pollution Control Board', 'Flagship integrated industrial estate supporting FMCG, pharma, auto, and electronics.', ['FMCG & Pharma', 'Automotive', 'Electronics'], ['IIE Haridwar']),
  stNode('guwahati', 'Guwahati', 'city', 'assam', 'assam', 'Assam', 'North-East', 'assam', 'PCBA', 'Pollution Control Board, Assam', 'Commercial, industrial, and healthcare gateway of Northeast India regulated by PCBA.', ['FMCG & Pharma', 'Oil/Gas Support', 'Healthcare & Hospitality'], ['Amingaon', 'Bamunimaidan']),
  stNode('patna', 'Patna', 'city', 'bihar', 'bihar', 'Bihar', 'East', 'bihar', 'BSPCB', 'Bihar State Pollution Control Board', 'Capital city spanning food processing, hospitals, real estate, and Bihta/Hajipur industrial belts.', ['Food & Dairy', 'Healthcare', 'Real Estate'], ['Bihta', 'Patliputra']),
  stNode('verna-industrial-estate', 'Verna Industrial Estate', 'industrial-area', 'goa', 'goa', 'Goa', 'West', 'goa', 'GSPCB', 'Goa State Pollution Control Board', 'Goa’s largest industrial estate hosting pharmaceuticals, beverages, and packaging units.', ['Pharmaceuticals', 'Food & Beverages', 'Packaging'], ['Verna Phases I–IV']),
];
