import { t } from 'elysia';
import { productCategories, productStatuses, productTypes } from '../domain/product';

const productTypeSchema = t.UnionEnum(productTypes);
const productCategorySchema = t.UnionEnum(productCategories);
const productStatusSchema = t.UnionEnum(productStatuses);

export const listProductsQuerySchema = t.Object({
  page: t.Optional(
    t.Numeric({
      minimum: 1,
      default: 1,
      description: 'Pagina atual para paginacao.'
    })
  ),
  perPage: t.Optional(
    t.Numeric({
      minimum: 1,
      maximum: 50,
      default: 12,
      description: 'Quantidade de itens por pagina.'
    })
  ),
  limit: t.Optional(
    t.Numeric({
      minimum: 1,
      maximum: 150,
      default: 50,
      description: 'Limite total de itens gerados para a consulta.'
    })
  ),
  type: t.Optional(productTypeSchema),
  category: t.Optional(productCategorySchema),
  search: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 80,
      description: 'Busca textual por titulo, marca e tags.'
    })
  )
});

export const productIdParamsSchema = t.Object({
  id: t.String({
    minLength: 3,
    maxLength: 120,
    description: 'ID unico do produto.'
  })
});

const imageSchema = t.Object({
  id: t.String(),
  url: t.String({ format: 'uri' }),
  alt: t.String(),
  isCover: t.Boolean()
});

const ratingDistributionSchema = t.Object({
  '1': t.Numeric(),
  '2': t.Numeric(),
  '3': t.Numeric(),
  '4': t.Numeric(),
  '5': t.Numeric()
});

const ratingSummarySchema = t.Object({
  average: t.Number({ minimum: 1, maximum: 5 }),
  totalReviews: t.Numeric({ minimum: 0 }),
  distribution: ratingDistributionSchema
});

const reviewSchema = t.Object({
  id: t.String(),
  userName: t.String(),
  score: t.UnionEnum([1, 2, 3, 4, 5]),
  title: t.String(),
  comment: t.String(),
  createdAt: t.String({ format: 'date-time' }),
  verifiedPurchase: t.Boolean()
});

const attributeSchema = t.Object({
  key: t.String(),
  label: t.String(),
  value: t.String()
});

const variationOptionSchema = t.Object({
  id: t.String(),
  sku: t.String(),
  name: t.String(),
  dimensions: t.Object({
    color: t.Optional(t.String()),
    size: t.Optional(t.String()),
    material: t.Optional(t.String()),
    style: t.Optional(t.String())
  }),
  stock: t.Numeric({ minimum: 0 }),
  additionalPrice: t.Number({ minimum: 0 })
});

const sellerSchema = t.Nullable(
  t.Object({
    id: t.String(),
    name: t.String(),
    slug: t.String(),
    rating: t.Number({ minimum: 1, maximum: 5 }),
    city: t.String(),
    state: t.String()
  })
);

export const productSchema = t.Object({
  id: t.String(),
  slug: t.String(),
  sku: t.String(),
  title: t.String(),
  shortDescription: t.String(),
  longDescription: t.String(),
  brand: t.String(),
  category: productCategorySchema,
  type: productTypeSchema,
  status: productStatusSchema,
  tags: t.Array(t.String()),
  images: t.Array(imageSchema),
  attributes: t.Array(attributeSchema),
  variationOptions: t.Array(variationOptionSchema),
  price: t.Number({ minimum: 0 }),
  compareAtPrice: t.Nullable(t.Number({ minimum: 0 })),
  currency: t.Literal('BRL'),
  stock: t.Numeric({ minimum: 0 }),
  rating: ratingSummarySchema,
  reviews: t.Array(reviewSchema),
  seller: sellerSchema,
  createdAt: t.String({ format: 'date-time' }),
  updatedAt: t.String({ format: 'date-time' })
});

export const productListResponseSchema = t.Object({
  data: t.Array(productSchema),
  meta: t.Object({
    page: t.Numeric({ minimum: 1 }),
    perPage: t.Numeric({ minimum: 1 }),
    total: t.Numeric({ minimum: 0 }),
    totalPages: t.Numeric({ minimum: 0 }),
    hasNextPage: t.Boolean(),
    hasPreviousPage: t.Boolean()
  })
});

export const productByIdResponseSchema = t.Object({
  data: productSchema
});

export const categoriesResponseSchema = t.Object({
  data: t.Array(
    t.Object({
      key: productCategorySchema,
      label: t.String()
    })
  )
});

export const errorResponseSchema = t.Object({
  message: t.String(),
  code: t.String()
});
