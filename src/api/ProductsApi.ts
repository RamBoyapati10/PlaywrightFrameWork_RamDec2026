import { APIResponse } from '@playwright/test';
import { ApiClient } from './ApiClient';

export class ProductsApi {
  constructor(private readonly client: ApiClient) {}
  getProducts(): Promise<APIResponse> { return this.client.get('/api/productsList'); }
  postProductsUnsupported(): Promise<APIResponse> { return this.client.postForm('/api/productsList', {}); }
  search(keyword: string): Promise<APIResponse> { return this.client.postForm('/api/searchProduct', { search_product: keyword }); }
  searchWithoutParameter(): Promise<APIResponse> { return this.client.postForm('/api/searchProduct', {}); }
}
