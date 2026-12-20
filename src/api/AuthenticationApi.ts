import { APIResponse } from '@playwright/test';
import { ApiClient } from './ApiClient';

export class AuthenticationApi {
  constructor(private readonly client: ApiClient) {}
  verifyLogin(email: string, password: string): Promise<APIResponse> {
    return this.client.postForm('/api/verifyLogin', { email, password });
  }
  verifyLoginWithoutEmail(password: string): Promise<APIResponse> {
    return this.client.postForm('/api/verifyLogin', { password });
  }
  deleteVerifyLoginUnsupported(): Promise<APIResponse> { return this.client.deleteForm('/api/verifyLogin', {}); }
}
