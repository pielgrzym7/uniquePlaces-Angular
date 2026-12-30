export type Place = {
  id: number;
  title: string;
  image: string;
  category: string;
  city: string;
  country: string;
  rating: number;
  priceCategory: string;
  tags: string[];
  hiddenTags?: string[];
  description: string;
  expanded: boolean;
};
