export const productTypes = [
  'simple',
  'variable',
  'bundle',
  'digital',
  'service'
] as const;

export const productCategories = [
  'electronics',
  'fashion',
  'home',
  'beauty',
  'sports',
  'books',
  'food',
  'pets',
  'toys',
  'automotive'
] as const;

export const productStatuses = ['draft', 'active', 'archived'] as const;

export const marketplaces = ['single-shop', 'marketplace'] as const;

export const variationDimensions = ['color', 'size', 'material', 'style'] as const;

export type ProductType = (typeof productTypes)[number];
export type ProductCategory = (typeof productCategories)[number];
export type ProductStatus = (typeof productStatuses)[number];
export type MarketplaceContext = (typeof marketplaces)[number];
export type VariationDimension = (typeof variationDimensions)[number];

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isCover: boolean;
}

export interface ProductRatingSummary {
  average: number;
  totalReviews: number;
  distribution: Record<'1' | '2' | '3' | '4' | '5', number>;
}

export interface ProductReview {
  id: string;
  userName: string;
  score: 1 | 2 | 3 | 4 | 5;
  title: string;
  comment: string;
  createdAt: string;
  verifiedPurchase: boolean;
}

export interface ProductAttribute {
  key: string;
  label: string;
  value: string;
}

export interface ProductVariationOption {
  id: string;
  sku: string;
  name: string;
  dimensions: Partial<Record<VariationDimension, string>>;
  stock: number;
  additionalPrice: number;
}

export interface SellerInfo {
  id: string;
  name: string;
  slug: string;
  rating: number;
  city: string;
  state: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  brand: string;
  category: ProductCategory;
  type: ProductType;
  status: ProductStatus;
  tags: string[];
  images: ProductImage[];
  attributes: ProductAttribute[];
  variationOptions: ProductVariationOption[];
  price: number;
  compareAtPrice: number | null;
  currency: 'BRL';
  stock: number;
  rating: ProductRatingSummary;
  reviews: ProductReview[];
  seller: SellerInfo | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ProductListFilters {
  page: number;
  perPage: number;
  limit: number;
  type?: ProductType;
  category?: ProductCategory;
  search?: string;
}

export interface ProductListResponse {
  data: Product[];
  meta: PaginationMeta;
}

export interface ProductByIdResponse {
  data: Product;
}

export interface ErrorResponse {
  message: string;
  code: string;
}

export const generationLimitByContext: Record<MarketplaceContext, number> = {
  'single-shop': 50,
  marketplace: 150
};
