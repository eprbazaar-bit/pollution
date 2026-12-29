import { GEO_INDIA_HUBS } from './geoIndiaData';
import { GEO_STATES_AND_UTS } from './geoStatesData';
import {
  GEO_LAST_VERIFIED,
  GEO_LEVEL_LABELS,
  type GeoLevel,
  type GeoNode,
  type LocationServicePageRecord,
} from './geoTypes';
import { GEO_WEST_BENGAL } from './geoWestBengalData';
import { LOCATION_SERVICE_PAGES } from './locationServicesData';

export {
  GEO_LAST_VERIFIED,
  GEO_LEVEL_LABELS,
  LOCATION_SERVICE_PAGES,
  type GeoLevel,
  type GeoNode,
  type LocationServicePageRecord,
};

export const ALL_GEO_NODES: GeoNode[] = [
  ...GEO_STATES_AND_UTS,
  ...GEO_WEST_BENGAL,
  ...GEO_INDIA_HUBS,
];

const GEO_BY_SLUG = new Map<string, GeoNode>(ALL_GEO_NODES.map((n) => [n.slug, n]));

export function getGeoNodeBySlug(slug: string): GeoNode | undefined {
  return GEO_BY_SLUG.get(slug);
}

export function getGeoChildren(parentSlug: string): GeoNode[] {
  return ALL_GEO_NODES.filter((n) => n.parentSlug === parentSlug);
}

export function getGeoAncestors(node: GeoNode): GeoNode[] {
  const chain: GeoNode[] = [];
  let cursor = node.parentSlug ? GEO_BY_SLUG.get(node.parentSlug) : undefined;
  let guard = 0;
  while (cursor && guard < 10) {
    chain.unshift(cursor);
    cursor = cursor.parentSlug ? GEO_BY_SLUG.get(cursor.parentSlug) : undefined;
    guard += 1;
  }
  return chain;
}

export function getGeoNodesByState(stateSlug: string): GeoNode[] {
  return ALL_GEO_NODES.filter((n) => n.stateSlug === stateSlug && n.slug !== stateSlug);
}

export function getIndexableGeoNodes(): GeoNode[] {
  return ALL_GEO_NODES.filter((n) => n.indexable);
}

export function getLocationServiceBySlug(slug: string): LocationServicePageRecord | undefined {
  return LOCATION_SERVICE_PAGES.find((p) => p.slug === slug);
}

export function getIndexableLocationServices(): LocationServicePageRecord[] {
  return LOCATION_SERVICE_PAGES.filter((p) => p.indexable);
}

export function getLocationServicesForLocation(locationSlug: string): LocationServicePageRecord[] {
  return LOCATION_SERVICE_PAGES.filter((p) => p.locationSlug === locationSlug && p.indexable);
}
