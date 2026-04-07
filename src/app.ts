import { openapi } from '@elysiajs/openapi';
import { Elysia, t } from 'elysia';
import { createProductRoutes } from './routes/product-routes';

const scalarConfig = {
  theme: 'mars'
} as const;

export const app = new Elysia({ name: 'fake-products-api' })
  .use(
    openapi({
      path: '/docs',
      specPath: '/docs/json',
      documentation: {
        info: {
          title: 'Fake Products API',
          version: '1.0.0',
          description:
            'API para geracao de produtos fake para desenvolvimento de single shop e marketplace.'
        },
        tags: [
          {
            name: 'Health',
            description: 'Status geral da API.'
          },
          {
            name: 'Single Shop',
            description: 'Catalogo voltado para loja unica.'
          },
          {
            name: 'Marketplace',
            description: 'Catalogo com dados de sellers para marketplace.'
          }
        ]
      },
      scalar: scalarConfig as never
    })
  )
  .get(
    '/health',
    () => ({
      status: 'ok' as const,
      timestamp: new Date().toISOString()
    }),
    {
      response: t.Object({
        status: t.Literal('ok'),
        timestamp: t.String({ format: 'date-time' })
      }),
      detail: {
        summary: 'Saude da API',
        description: 'Retorna o estado atual para monitoramento.',
        tags: ['Health']
      }
    }
  )
  .use(
    createProductRoutes({
      context: 'single-shop',
      prefix: '/api/single-shop',
      tag: 'Single Shop',
      description: 'Catalogo para cenario de loja unica'
    })
  )
  .use(
    createProductRoutes({
      context: 'marketplace',
      prefix: '/api/marketplace',
      tag: 'Marketplace',
      description: 'Catalogo para cenario de multiplos sellers'
    })
  );
