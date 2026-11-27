import type { CategoryProductsParams, ProductListParams } from './api'

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (params: ProductListParams) =>
    [...productKeys.lists(), params] as const,
  byCategory: (params: CategoryProductsParams) =>
    [...productKeys.lists(), 'category', params] as const,
  categories: () => [...productKeys.all, 'categories'] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: string | number) =>
    [...productKeys.details(), String(id)] as const,
}
