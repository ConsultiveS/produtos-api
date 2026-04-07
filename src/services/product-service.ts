import { fakerPT_BR as faker } from '@faker-js/faker';
import {
  generationLimitByContext,
  marketplaces,
  productCategories,
  productTypes,
  type MarketplaceContext,
  type Product,
  type ProductByIdResponse,
  type ProductCategory,
  type ProductListFilters,
  type ProductListResponse,
  type ProductReview,
  type ProductType,
  type SellerInfo,
  type VariationDimension
} from '../domain/product';
import { buildPaginationMeta, paginate } from '../utils/pagination';

const categoryLabels: Record<ProductCategory, string> = {
  electronics: 'Eletronicos',
  fashion: 'Moda',
  home: 'Casa',
  beauty: 'Beleza',
  sports: 'Esportes',
  books: 'Livros',
  food: 'Alimentos',
  pets: 'Pets',
  toys: 'Brinquedos',
  automotive: 'Automotivo'
};

const brandPool = [
  'NovaLine',
  'Urban Pulse',
  'Casa Brisa',
  'VitaGlow',
  'HyperTech',
  'PrimePet',
  'FitMotion',
  'Livre BookLab',
  'AutoCore',
  'Sabor Real'
] as const;

const brazilianStates = ['SP', 'RJ', 'MG', 'PR', 'RS', 'BA', 'PE', 'CE', 'SC', 'GO'] as const;
const variationDimensionValues: Record<VariationDimension, readonly string[]> = {
  color: ['Black', 'White', 'Blue', 'Red', 'Green', 'Gray'],
  size: ['PP', 'P', 'M', 'G', 'GG', 'XG'],
  material: ['Cotton', 'Leather', 'ABS', 'Aluminum', 'Polyester', 'Wood'],
  style: ['Classic', 'Premium', 'Sport', 'Minimal', 'Vintage']
};

const reviewTitles = [
  'Excelente custo-beneficio',
  'Boa qualidade',
  'Poderia ser melhor',
  'Entrega rapida e produto otimo',
  'Atendeu as expectativas'
] as const;

const makeSeller = (index: number): SellerInfo => {
  const city = faker.location.city();

  return {
    id: `seller-${index + 1}`,
    name: `${faker.company.name()} Store`,
    slug: `seller-${index + 1}-${faker.helpers.slugify(city).toLowerCase()}`,
    rating: faker.number.float({ min: 3.5, max: 5, fractionDigits: 1 }),
    city,
    state: faker.helpers.arrayElement([...brazilianStates])
  };
};

const makeReviews = (quantity: number): ProductReview[] =>
  Array.from({ length: quantity }, () => {
    const score = faker.helpers.arrayElement([1, 2, 3, 4, 5] as const);

    return {
      id: faker.string.uuid(),
      userName: faker.person.firstName(),
      score,
      title: faker.helpers.arrayElement([...reviewTitles]),
      comment: faker.lorem.sentence({ min: 6, max: 16 }),
      createdAt: faker.date.recent({ days: 80 }).toISOString(),
      verifiedPurchase: faker.datatype.boolean({ probability: 0.78 })
    };
  });

const makeDistributionFromReviews = (reviews: ProductReview[]) => {
  const distribution: Record<'1' | '2' | '3' | '4' | '5', number> = {
    '1': 0,
    '2': 0,
    '3': 0,
    '4': 0,
    '5': 0
  };

  for (const review of reviews) {
    distribution[String(review.score) as keyof typeof distribution] += 1;
  }

  return distribution;
};

const makeVariationOptions = (baseSku: string, productType: ProductType) => {
  if (productType !== 'variable') {
    return [];
  }

  const amount = faker.number.int({ min: 2, max: 5 });

  return Array.from({ length: amount }, (_, index) => {
    const dimensions: Partial<Record<VariationDimension, string>> = {
      color: faker.helpers.arrayElement([...variationDimensionValues.color]),
      size: faker.helpers.arrayElement([...variationDimensionValues.size])
    };

    if (faker.datatype.boolean({ probability: 0.55 })) {
      dimensions.material = faker.helpers.arrayElement([...variationDimensionValues.material]);
    }

    return {
      id: faker.string.uuid(),
      sku: `${baseSku}-V${index + 1}`,
      name: `Variation ${index + 1}`,
      dimensions,
      stock: faker.number.int({ min: 0, max: 140 }),
      additionalPrice: faker.number.float({ min: 0, max: 90, fractionDigits: 2 })
    };
  });
};

const makeProduct = (context: MarketplaceContext, index: number): Product => {
  const type = faker.helpers.arrayElement([...productTypes]);
  const category = faker.helpers.arrayElement([...productCategories]);
  const title = faker.commerce.productName();
  const baseSku = `${context.toUpperCase().replace('-', '')}-${String(index + 1).padStart(5, '0')}`;
  const reviews = makeReviews(faker.number.int({ min: 2, max: 24 }));
  const totalScore = reviews.reduce((acc, review) => acc + review.score, 0);
  const distribution = makeDistributionFromReviews(reviews);

  return {
    id: `${context}-prd-${index + 1}`,
    slug: `${faker.helpers.slugify(title).toLowerCase()}-${index + 1}`,
    sku: baseSku,
    title,
    shortDescription: faker.commerce.productDescription(),
    longDescription: `${faker.lorem.paragraph({ min: 3, max: 5 })}\n\n${faker.lorem.paragraph({ min: 3, max: 5 })}`,
    brand: faker.helpers.arrayElement([...brandPool]),
    category,
    type,
    status: faker.helpers.arrayElement(['active', 'active', 'active', 'draft', 'archived'] as const),
    tags: faker.helpers.multiple(() => faker.commerce.productAdjective().toLowerCase(), {
      count: { min: 2, max: 5 }
    }),
    images: Array.from({ length: faker.number.int({ min: 2, max: 5 }) }, (_, imageIndex) => ({
      id: faker.string.uuid(),
      url: `https://picsum.photos/seed/${context}-${index + 1}-${imageIndex + 1}/900/900`,
      alt: `${title} - image ${imageIndex + 1}`,
      isCover: imageIndex === 0
    })),
    attributes: [
      { key: 'weight', label: 'Peso', value: `${faker.number.float({ min: 0.2, max: 12, fractionDigits: 2 })} kg` },
      { key: 'warranty', label: 'Garantia', value: `${faker.number.int({ min: 3, max: 24 })} meses` },
      { key: 'origin', label: 'Origem', value: faker.helpers.arrayElement(['Nacional', 'Importado']) },
      { key: 'material', label: 'Material', value: faker.helpers.arrayElement([...variationDimensionValues.material]) }
    ],
    variationOptions: makeVariationOptions(baseSku, type),
    price: faker.number.float({ min: 19, max: 3599, fractionDigits: 2 }),
    compareAtPrice: faker.datatype.boolean({ probability: 0.6 })
      ? faker.number.float({ min: 39, max: 3999, fractionDigits: 2 })
      : null,
    currency: 'BRL',
    stock: faker.number.int({ min: 0, max: 450 }),
    rating: {
      average: Number((totalScore / reviews.length).toFixed(1)),
      totalReviews: reviews.length,
      distribution
    },
    reviews,
    seller: context === 'marketplace' ? makeSeller(index) : null,
    createdAt: faker.date.past({ years: 1 }).toISOString(),
    updatedAt: faker.date.recent({ days: 20 }).toISOString()
  };
};

const buildProductPool = (context: MarketplaceContext, limit: number): Product[] => {
  faker.seed(1000 + limit + (context === 'single-shop' ? 1 : 2));
  return Array.from({ length: limit }, (_, index) => makeProduct(context, index));
};

const sanitizeLimit = (requestedLimit: number, context: MarketplaceContext): number => {
  const maxLimit = generationLimitByContext[context];
  return Math.max(1, Math.min(requestedLimit, maxLimit));
};

const applyFilters = (products: readonly Product[], filters: ProductListFilters): Product[] => {
  const search = filters.search?.trim().toLowerCase();

  return products.filter((product) => {
    if (filters.type && product.type !== filters.type) {
      return false;
    }

    if (filters.category && product.category !== filters.category) {
      return false;
    }

    if (!search) {
      return true;
    }

    const haystack = [product.title, product.brand, ...product.tags].join(' ').toLowerCase();
    return haystack.includes(search);
  });
};

export const getProductCategories = () =>
  productCategories.map((key) => ({
    key,
    label: categoryLabels[key]
  }));

export const getProducts = (
  context: MarketplaceContext,
  filters: ProductListFilters
): ProductListResponse => {
  const limit = sanitizeLimit(filters.limit, context);
  const pool = buildProductPool(context, limit);
  const filtered = applyFilters(pool, filters);
  const data = paginate(filtered, filters.page, filters.perPage);
  const meta = buildPaginationMeta(filters.page, filters.perPage, filtered.length);

  return {
    data,
    meta
  };
};

export const getProductById = (
  context: MarketplaceContext,
  id: string
): ProductByIdResponse | null => {
  const pool = buildProductPool(context, generationLimitByContext[context]);
  const match = pool.find((product) => product.id === id);

  if (!match) {
    return null;
  }

  return { data: match };
};

export const isMarketplaceContext = (value: string): value is MarketplaceContext =>
  marketplaces.includes(value as MarketplaceContext);
