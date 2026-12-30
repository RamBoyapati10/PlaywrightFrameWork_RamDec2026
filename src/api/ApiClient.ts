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

  async get(path: string): Promise<APIResponse> {
    const context = await this.getContext();
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const response = await context.get(path);
      if (response.status() !== 503 || attempt === 2) return response;
      await new Promise(resolve => setTimeout(resolve, 250 * 2 ** attempt));
    }
    throw new Error(`GET ${path} retry loop ended unexpectedly`);
  }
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
