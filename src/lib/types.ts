

export type ProductImage = {
  id: string;
  url: string;
  alt: string;
  hint: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  images: ProductImage[];
  category: string;
  sku: string;
  stock: number;
  weight: number;
  rating: number;
  reviews: number;
  slug: string;
};

export type CartItem = {
  id: string;
  quantity: number;
  name: string;
  price: number;
  image: ProductImage;
};

export type CustomerDetails = {
    name: string;
    address: string;
    city: string;
    phone: string;
    paymentMethod: "cod" | "card";
}

export type Order = {
  id: string;
  customer: string; 
  date: string;
  total: number;
  status: 'جديد' | 'مؤكد' | 'مشحون' | 'مكتمل' | 'ملغى';
  items: CartItem[];
  customerDetails: CustomerDetails;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  joinDate: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Customer' | 'WholesaleClient';
};

export type HomePageSettings = {
  hero: {
    title: string;
    subtitle: string;
    ctaText: string;
  };
  benefitsSection: {
    title: string;
    subtitle: string;
  };
  benefits: {
    title: string;
    description: string;
  }[];
};

export type NavLink = {
  href: string;
  label: string;
};

export type SocialLink = {
  id: string;
  name: string;
  href: string;
  icon: string; // SVG content as a string
}

export type FooterLinkSection = {
  title: string;
  links: NavLink[];
};

export type LinkSettings = {
  headerLinks: NavLink[];
  footerLinks: FooterLinkSection[];
  socialLinks: SocialLink[];
};
