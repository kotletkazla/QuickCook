export interface Product {
  id: string;
  title: string;
  price: number;
  priceFormatted: string;
  currency: string;
  priceEur: number;
  eurFormatted: string;
  source: string;
  sourceCountry: string;
  countryFlag: string;
  imageUrl: string;
  productLink: string;
  searchRegion: string;
  rating?: number;
  reviews?: number;
  description?: string;
}

export interface SearchResponse {
  results: Product[];
  query: string;
  total: number;
  averageEur: number;
}
