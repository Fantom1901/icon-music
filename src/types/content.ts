export interface CmsTrack {
  id: string;
  artist: string;
  title: string;
  duration: string;
  yandexMusicUrl: string;
  audioUrl?: string;
  coverUrl?: string;
  order?: number;
}

export interface CmsReview {
  id: string;
  name: string;
  role: string;
  badge?: string;
  avatar: string;
  text: string;
  order?: number;
}

export type ServiceAudience = "studio" | "business";

export interface CmsService {
  id: string;
  title: string;
  description: string;
  icon: string;
  audience: ServiceAudience;
  order?: number;
}

export interface CmsPricingItem {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  unit?: string;
  order?: number;
}

export interface CmsGalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  className: string;
  objectPosition?: string;
  order?: number;
}
