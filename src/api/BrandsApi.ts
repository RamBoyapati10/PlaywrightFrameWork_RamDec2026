import { APIResponse } from '@playwright/test';
import { ApiClient } from './ApiClient';

export class BrandsApi {
  constructor(private readonly client: ApiClient) {}
  getBrands(): Promise<APIResponse> { return this.client.get('/api/brandsList'); }
  putBrandsUnsupported(): Promise<APIResponse> { return this.client.putForm('/api/brandsList', {}); }
}
