export type Language = 'it' | 'en';

export type CategoryId =
  | 'antipasti'
  | 'pizze-rosse'
  | 'pizze-bianche'
  | 'bibite'
  | 'vini'
  | 'bar';

export type DietaryTag =
  | 'vegetariano'
  | 'vegano'
  | 'piccante';

export interface LocalizedText {
  it: string;
  en: string;
}

export interface MenuItem {
  id: string;
  categoryId: CategoryId;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  priceMaxi?: number;
  unit?: string;
  image?: string;
  featured?: boolean;
  signature?: boolean;
  dietary?: DietaryTag[];
  allergens?: number[];
}

export interface MenuCategory {
  id: CategoryId;
  label: LocalizedText;
  subtitle: LocalizedText;
  hasDualPrice?: boolean;
}

export interface AllergenInfo {
  id: number;
  name: LocalizedText;
  detail: LocalizedText;
}

export interface OpeningHour {
  days: LocalizedText;
  hours: string;
}

export interface RestaurantConfig {
  name: string;
  tagline: LocalizedText;
  heroTitle: LocalizedText;
  heroDescription: LocalizedText;
  address: string;
  city: string;
  phone: string;
  email: string;
  instagram: string;
  instagramUrl: string;
  facebook: string;
  facebookUrl: string;
  copertoPrice: number;
  extrasFromPrice: number;
  serviceNote: LocalizedText;
  openingHours: OpeningHour[];
}

export interface MenuExportPayload {
  restaurant: RestaurantConfig;
  categories: MenuCategory[];
  items: MenuItem[];
}
