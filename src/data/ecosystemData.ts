export type EcosystemTag =
  | 'corporate'
  | 'epr'
  | 'plastic'
  | 'metal'
  | 'credit-trading'
  | 'swm'
  | 'compostable'
  | 'scrap'
  | 'waste';

export type EcosystemIconKey =
  | 'building'
  | 'layers'
  | 'recycle'
  | 'leaf'
  | 'globe'
  | 'cog'
  | 'package'
  | 'repeat'
  | 'trash';

export interface EcosystemPlatform {
  id: string;
  name: string;
  domain: string;
  url: string;
  categoryLabel: string;
  shortTagline: string;
  description: string;
  focusAreas: string[];
  ctaLabel: string;
  iconKey: EcosystemIconKey;
  logoSrc?: string;
  logoStyle?: 'square' | 'square-dark' | 'wide-light' | 'wide-dark';
  tags: EcosystemTag[];
  tier: 'parent' | 'core' | 'specialist';
  accentColor: string;
}

export const ECOSYSTEM_DISCLAIMER =
  'All platforms listed below are private specialist service websites supporting the Pollution Consultants & A2Z Waste Management Solutions ecosystem. They are not government bodies, ministries, or statutory regulatory authorities.';

export const FOOTER_ECOSYSTEM_STATEMENT =
  'Pollution Consultants is powered by A2Z Waste Management Solutions and supported by a specialist environmental services ecosystem.';

export const ECOSYSTEM_PLATFORMS: EcosystemPlatform[] = [
  {
    id: 'a2z-waste-solutions',
    name: 'A2Z Waste Management Solutions',
    domain: 'a2zwastesolutions.in',
    url: 'https://a2zwastesolutions.in/',
    categoryLabel: 'Powering Corporate Platform',
    shortTagline: 'Industrial waste operations & SWM engineering',
    description:
      'Corporate website of A2Z Waste Management Solutions, which powers Pollution Consultants. Covers end-to-end industrial waste handling, Bulk Waste Generator (BWG) alignment, solid waste engineering, and statutory waste compliance support.',
    focusAreas: ['Industrial Waste Operations', 'SWM & BWG Compliance', 'Statutory Advisory'],
    ctaLabel: 'Visit A2Z Waste Solutions',
    iconKey: 'building',
    logoSrc: '/assets/aistudio/image_185331df.png',
    logoStyle: 'square',
    tags: ['corporate', 'swm', 'waste'],
    tier: 'parent',
    accentColor: '#0F2238',
  },
  {
    id: 'nyanvi-ecoclean',
    name: 'Nyanvi EcoClean',
    domain: 'nyanviecoclean.com',
    url: 'https://nyanviecoclean.com/',
    categoryLabel: 'Corporate Ecosystem Platform',
    shortTagline: 'Recycling & circular-economy operations',
    description:
      'Corporate platform of Nyanvi EcoClean Private Limited, operating pan-India waste management advisory, material recycling coordination, and circular-economy linkages across aggregators, recovery facilities, and waste-to-energy partners.',
    focusAreas: ['Recycling Solutions', 'Circular Economy Infrastructure', 'Waste Advisory'],
    ctaLabel: 'Visit Nyanvi EcoClean',
    iconKey: 'globe',
    logoSrc: '/assets/aistudio/image_73a70902.png',
    logoStyle: 'square-dark',
    tags: ['corporate', 'waste', 'epr', 'scrap'],
    tier: 'parent',
    accentColor: '#14452F',
  },
  {
    id: 'epr-bazaar',
    name: 'EPR Bazaar',
    domain: 'eprbazaar.com',
    url: 'https://eprbazaar.com/',
    categoryLabel: 'EPR & Waste Platform',
    shortTagline: 'EPR registration, compliance & waste services',
    description:
      'Dedicated B2B platform supporting Producers, Importers, and Brand Owners (PIBOs) with Extended Producer Responsibility (EPR) registration assistance, CPCB portal workflows, annual return filings, and recycler documentation across plastic, e-waste, battery, and tyre streams.',
    focusAreas: ['EPR Registration', 'PIBO Compliance', 'Annual Returns'],
    ctaLabel: 'Visit EPR Bazaar',
    iconKey: 'layers',
    logoSrc: '/assets/aistudio/image_6abeb6a6.png',
    logoStyle: 'wide-light',
    tags: ['epr', 'plastic', 'metal', 'credit-trading', 'waste'],
    tier: 'core',
    accentColor: '#14452F',
  },
  {
    id: 'scrapline',
    name: 'Scrapline',
    domain: 'scrapline.in',
    url: 'https://scrapline.in/',
    categoryLabel: 'Scrap & Recycling Platform',
    shortTagline: 'Digital scrap collection & material recovery',
    description:
      'Digital scrap management and recycling platform operated by Nyanvi EcoClean Private Limited (Kolkata). Supports scheduled scrap collection and procurement, industrial waste handling, and responsible recycling of metals, paper, cardboard, plastics, and e-waste (excluding hazardous and bio-medical waste).',
    focusAreas: ['Digital Scrap Collection', 'Industrial Non-Hazardous Scrap', 'Material Recycling'],
    ctaLabel: 'Visit Scrapline',
    iconKey: 'recycle',
    logoSrc: '/assets/aistudio/image_a0ef7f76.png',
    logoStyle: 'wide-dark',
    tags: ['scrap', 'waste', 'metal', 'plastic'],
    tier: 'core',
    accentColor: '#1D5B42',
  },
  {
    id: 'compostables',
    name: 'Compostables.in',
    domain: 'compostables.in',
    url: 'https://compostables.in/',
    categoryLabel: 'Compostable Products & Compliance',
    shortTagline: 'Compostable packaging, CPCB certification & EPR',
    description:
      'Specialist marketplace and advisory hub for compostable alternatives such as bin liners, carry bags, pouches, and granules, along with guidance on CPCB compostable product certification workflows and relevant EPR compliance requirements.',
    focusAreas: ['Compostable Packaging', 'CPCB Certification Support', 'EPR Alignment'],
    ctaLabel: 'Visit Compostables.in',
    iconKey: 'leaf',
    logoSrc: '/assets/aistudio/image_236747da.png',
    logoStyle: 'square',
    tags: ['compostable', 'plastic', 'epr', 'swm'],
    tier: 'core',
    accentColor: '#2B6E4A',
  },
  {
    id: 'nfm-epr-bazaar',
    name: 'NFM – EPR Bazaar',
    domain: 'nfm.eprbazaar.com',
    url: 'https://nfm.eprbazaar.com/',
    categoryLabel: 'Specialist EPR Vertical',
    shortTagline: 'Non-Ferrous Metal EPR compliance',
    description:
      'Focused vertical under EPR Bazaar addressing Non-Ferrous Metal scrap EPR compliance—covering aluminium, copper, and zinc scrap obligations, target assessment, and documentation aligned with emerging MoEFCC/CPCB rules.',
    focusAreas: ['Aluminium, Copper & Zinc', 'Metal Scrap EPR', 'Target Readiness'],
    ctaLabel: 'Visit NFM Portal',
    iconKey: 'cog',
    logoSrc: '/assets/aistudio/image_402d4c5d.png',
    logoStyle: 'wide-light',
    tags: ['metal', 'epr', 'scrap'],
    tier: 'specialist',
    accentColor: '#17324F',
  },
  {
    id: 'plastic-epr-bazaar',
    name: 'Plastic – EPR Bazaar',
    domain: 'plastic.eprbazaar.com',
    url: 'https://plastic.eprbazaar.com/',
    categoryLabel: 'Specialist EPR Vertical',
    shortTagline: 'Plastic packaging EPR compliance',
    description:
      'Dedicated Plastic EPR specialist vertical supporting Category I–IV plastic packaging classification, PIBO and PWP registration readiness, target tracking, and annual return documentation workflows.',
    focusAreas: ['Category I–IV Packaging', 'PIBO & PWP Support', 'Plastic Returns'],
    ctaLabel: 'Visit Plastic EPR Hub',
    iconKey: 'package',
    logoSrc: '/assets/aistudio/image_402d4c5d.png',
    logoStyle: 'wide-light',
    tags: ['plastic', 'epr', 'waste'],
    tier: 'specialist',
    accentColor: '#17324F',
  },
  {
    id: 'etp-epr-bazaar',
    name: 'ETP – EPR Bazaar',
    domain: 'etp.eprbazaar.com',
    url: 'https://etp.eprbazaar.com/',
    categoryLabel: 'Specialist EPR Vertical',
    shortTagline: 'EPR credit trading & exchange platform',
    description:
      'Dedicated EPR Trading Platform connecting obligated entities and registered recyclers for documentation and exchange of EPR credits/certificates across plastic, e-waste, battery, waste tyre, and used oil streams.',
    focusAreas: ['EPR Credit Exchange', 'Recycler Certificates', 'Multi-Stream Coverage'],
    ctaLabel: 'Visit Credit Platform',
    iconKey: 'repeat',
    logoSrc: '/assets/aistudio/image_402d4c5d.png',
    logoStyle: 'wide-light',
    tags: ['credit-trading', 'epr', 'plastic', 'metal'],
    tier: 'specialist',
    accentColor: '#0F2238',
  },
  {
    id: 'swm-epr-bazaar',
    name: 'SWM – EPR Bazaar',
    domain: 'swm.eprbazaar.com',
    url: 'https://swm.eprbazaar.com/',
    categoryLabel: 'Specialist SWM Vertical',
    shortTagline: 'Solid Waste Management compliance platform',
    description:
      'Dedicated Solid Waste Management vertical supporting structured SWM planning, source segregation systems, Bulk Waste Generator duties, and waste compliance documentation across Indian jurisdictions.',
    focusAreas: ['SWM Compliance', 'Bulk Waste Generators', 'Waste Planning'],
    ctaLabel: 'Visit SWM Platform',
    iconKey: 'trash',
    logoSrc: '/assets/aistudio/image_402d4c5d.png',
    logoStyle: 'wide-light',
    tags: ['swm', 'waste', 'compostable'],
    tier: 'specialist',
    accentColor: '#14452F',
  },
];

export function getEcosystemPlatformsByTags(tags: EcosystemTag[], limit = 4): EcosystemPlatform[] {
  if (tags.length === 0) return [];
  const scored = ECOSYSTEM_PLATFORMS.map((platform) => {
    const score = tags.reduce((acc, tag) => acc + (platform.tags.includes(tag) ? 1 : 0), 0);
    return { platform, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((e) => e.platform);
}

/**
 * Derive relevant ecosystem tags from a catalog service slug / pillar,
 * department service slug / group, or knowledge topic slug.
 */
export function inferEcosystemTags(context: string): EcosystemTag[] {
  const s = context.toLowerCase();
  const tags = new Set<EcosystemTag>();

  if (s.includes('plastic') || s.includes('packaging')) {
    tags.add('plastic');
    tags.add('epr');
  }
  if (s.includes('compost') || s.includes('organic') || s.includes('biodegrad')) {
    tags.add('compostable');
    tags.add('swm');
  }
  if (s.includes('metal') || s.includes('non-ferrous') || s.includes('alum') || s.includes('copper') || s.includes('elv')) {
    tags.add('metal');
    tags.add('scrap');
    tags.add('epr');
  }
  if (s.includes('scrap') || s.includes('recycl') || s.includes('recovery') || s.includes('mrf')) {
    tags.add('scrap');
    tags.add('waste');
  }
  if (s.includes('swm') || s.includes('solid-waste') || s.includes('bulk-waste') || s.includes('municipal') || s.includes('waste-management-plan')) {
    tags.add('swm');
    tags.add('waste');
  }
  if (s.includes('credit') || s.includes('certificate') || s.includes('trading') || s.includes('target')) {
    tags.add('credit-trading');
    tags.add('epr');
  }
  if (s.includes('epr') || s.includes('e-waste') || s.includes('ewaste') || s.includes('battery') || s.includes('tyre') || s.includes('used-oil') || s.includes('producer')) {
    tags.add('epr');
    tags.add('credit-trading');
  }
  if (s.includes('waste') || s.includes('hazardous') || s.includes('biomedical') || s.includes('cd-waste') || s.includes('c-and-d') || s.includes('fly-ash')) {
    tags.add('waste');
    tags.add('corporate');
  }

  return Array.from(tags);
}
