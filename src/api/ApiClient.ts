import { APIRequestContext, APIResponse, request } from '@playwright/test';

export class ApiClient {
  readonly baseUrl: string;
  private context?: APIRequestContext;

  constructor(baseUrl: string) { this.baseUrl = baseUrl.replace(/\/$/, ''); }

  async getContext(): Promise<APIRequestContext> {
    if (!this.context) this.context = await request.newContext({ baseURL: this.baseUrl, extraHTTPHeaders: { Accept: 'application/json' } });
    return this.context;
  }

  async dispose(): Promise<void> { await this.context?.dispose(); this.context = undefined; }

  async get(path: string): Promise<APIResponse> { return (await this.getContext()).get(path); }
  async postForm(path: string, form: Record<string, string>): Promise<APIResponse> {
    return (await this.getContext()).post(path, { form });
  }
  async putForm(path: string, form: Record<string, string>): Promise<APIResponse> {
    return (await this.getContext()).put(path, { form });
  }
  async deleteForm(path: string, form: Record<string, string>): Promise<APIResponse> {
    return (await this.getContext()).delete(path, { form });
  }
}
