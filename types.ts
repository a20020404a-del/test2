
export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  description: string;
  duration: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: string;
  title: string;
}

export interface AIAdvice {
  title: string;
  description: string;
  colorPalette: string[];
  tips: string[];
}
