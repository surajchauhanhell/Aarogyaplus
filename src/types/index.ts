export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  brand: string;
  pack: string;
  price: number;
  available: boolean;
  icon: string;
  tone: string;
  description: string;
  labelNote: string;
};

export type Language = 'en' | 'mr' | 'hi';
