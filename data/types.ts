export type ContentCategory = "wisata" | "kuliner" | "layanan" | "budaya" | "transportasi" | "berita";

export interface ContentItem {
  id: string;
  slug: string;
  name: string;
  category: ContentCategory;
  shortDescription: string;
  fullDescription: string;
  coordinates3D: [number, number, number];
  latitude?: number;
  longitude?: number;
  images: string[];
  services: string[];
  openingHours: string;
  contact: string;
  verified: boolean;
  source: string;
  lastUpdated: string;
}
