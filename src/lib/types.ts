export type Cafe = {
  id: number;
  name: string;
  category: string;
  area: string;
  address: string;
  rating: number;
  reviewCount: number;
  ratingBayes: number;
  lat: number;
  lng: number;
  hours: string;
  priceRange: string;
  /** Vektor harga 4 interval: <=25rb, 25-50rb, 50-100rb, >100rb (imputasi bila harga kosong) */
  priceVec: number[];
  priceImputed: boolean;
  mapsUrl: string;
};

export type Preference = { category?: string; area?: string; price?: number };

export type Result = Cafe & {
  score: number;
  scorePct: number;
  catMatch: boolean;
  areaMatch: boolean;
  priceMatch: boolean;
};
