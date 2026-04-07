import type { PaginationMeta } from '../domain/product';

export const buildPaginationMeta = (
  page: number,
  perPage: number,
  total: number
): PaginationMeta => {
  const totalPages = total === 0 ? 0 : Math.ceil(total / perPage);

  return {
    page,
    perPage,
    total,
    totalPages,
    hasNextPage: totalPages > 0 && page < totalPages,
    hasPreviousPage: page > 1
  };
};

export const paginate = <T>(items: readonly T[], page: number, perPage: number): T[] => {
  const start = (page - 1) * perPage;
  const end = start + perPage;
  return items.slice(start, end);
};
