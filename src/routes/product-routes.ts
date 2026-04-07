import { Elysia } from 'elysia';
import {
  generationLimitByContext,
  type MarketplaceContext,
  type ProductCategory,
  type ProductType
} from '../domain/product';
import {
  categoriesResponseSchema,
  errorResponseSchema,
  listProductsQuerySchema,
  productByIdResponseSchema,
  productIdParamsSchema,
  productListResponseSchema
} from '../schemas/product-schema';
import { getProductById, getProductCategories, getProducts } from '../services/product-service';

interface ProductRouteConfig {
  context: MarketplaceContext;
  prefix: string;
  tag: string;
  description: string;
}

const getSafeQueryNumbers = (
  context: MarketplaceContext,
  query: {
  page?: number;
  perPage?: number;
  limit?: number;
}
) => ({
  page: query.page ?? 1,
  perPage: query.perPage ?? 12,
  limit: query.limit ?? generationLimitByContext[context]
});

export const createProductRoutes = ({
  context,
  prefix,
  tag,
  description
}: ProductRouteConfig) =>
  new Elysia({ prefix, tags: [tag] })
    .get(
      '/products',
      ({ query }) => {
        const { page, perPage, limit } = getSafeQueryNumbers(context, query);

        return getProducts(context, {
          page,
          perPage,
          limit,
          type: query.type as ProductType | undefined,
          category: query.category as ProductCategory | undefined,
          search: query.search
        });
      },
      {
        query: listProductsQuerySchema,
        response: {
          200: productListResponseSchema,
          400: errorResponseSchema
        },
        detail: {
          summary: `Listar produtos (${context})`,
          description: `${description} com paginação, filtros por tipo/categoria e limite de geração.`,
          tags: [tag]
        }
      }
    )
    .get(
      '/products/:id',
      ({ params, set }) => {
        const result = getProductById(context, params.id);

        if (!result) {
          set.status = 404;

          return {
            message: 'Produto não encontrado para o contexto informado.',
            code: 'PRODUCT_NOT_FOUND'
          };
        }

        return result;
      },
      {
        params: productIdParamsSchema,
        response: {
          200: productByIdResponseSchema,
          404: errorResponseSchema
        },
        detail: {
          summary: `Buscar produto por ID (${context})`,
          description: 'Retorna um único produto com imagens, atributos, variações e avaliações.',
          tags: [tag]
        }
      }
    )
    .get(
      '/categories',
      () => ({
        data: getProductCategories()
      }),
      {
        response: {
          200: categoriesResponseSchema
        },
        detail: {
          summary: `Listar categorias (${context})`,
          description: 'Retorna categorias disponíveis para filtros de catálogo.',
          tags: [tag]
        }
      }
    );
