export type User = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type Review = {
  id: string;
  user: User;
  rating: number;
  comment: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  category: string;
  price: {
    credits?: number;
    cash?: number;
  };
  provider: User;
  images: string[];
  rating: number;
  reviewCount: number;
};
