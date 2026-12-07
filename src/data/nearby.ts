import entries from './nearby-places.json';
import { languagesList } from '../i18n/ui';

export type NearbyLanguage = (typeof languagesList)[number];

export const attractionGroups = ['east', 'outer', 'city'];
export const visitKinds = ['outdoor', 'temple', 'camp', 'museum', 'public', 'show', 'shop'];
export const guideUrl = 'https://tourism.ub.gov.mn/wp-content/uploads/Ulaanbaatar-english-2025-hewleh_compressed.pdf';
type Localized<Value = string> = Record<NearbyLanguage, Value>;

interface Attraction {
  slug: string;
  group: string;
  kind: string;
  names: Localized;
  stories: Localized;
  heritage: Localized;
  feature: Localized;
  arrival: Localized;
  viewpoint: Localized;
  extraPhotos?: { file: string; source: string; width: number; height: number; caption: Localized }[];
  mapArea: string;
  duration: Localized;
  page?: number;
  photo?: string;
  width?: number;
  height?: number;
  manager?: Localized;
  managerSource?: string;
  hours?: Localized;
  visitSource?: string;
  phone?: string;
  rating?: { score: number; count: number; checked: string; source: string };
  fee?: Localized;
  source?: string;
  area?: Localized;
  route?: Localized<string[]>;
  transport?: Localized;
  tip?: Localized;
  photoTip?: Localized;
  mapPoints?: { name: Localized; query: string; area: string }[];
  extraLinks?: { name: Localized; url: string }[];
}

export const nearbyPlaces: Attraction[] = entries;

export function mapFor(name: string, area: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${area}, Mongolia`)}`;
}

export function attractionPath(slug: string) {
  return `/attractions/${slug}`;
}

export function localAttraction(lang: NearbyLanguage, slug: string) {
  return `/${lang}${attractionPath(slug)}/`;
}
