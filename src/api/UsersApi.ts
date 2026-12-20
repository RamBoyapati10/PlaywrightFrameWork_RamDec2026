import { APIResponse } from '@playwright/test';
import { ApiClient } from './ApiClient';

export class UsersApi {
  constructor(private readonly client: ApiClient) {}
  createAccount(data: { name: string; email: string; password: string }): Promise<APIResponse> {
    return this.client.postForm('/api/createAccount', {
      name: data.name,
      email: data.email,
      password: data.password,
      title: 'Mr',
      birth_date: '20',
      birth_month: '12',
      birth_year: '1990',
      firstname: 'QA',
      lastname: 'Automation',
      company: 'Test',
      address1: '123 Test Street',
      address2: '',
      country: 'United States',
      zipcode: '90001',
      state: 'California',
      city: 'Los Angeles',
      mobile_number: '1234567890',
    });
  }
  updateAccount(email: string, password: string, name: string): Promise<APIResponse> {
    return this.client.putForm('/api/updateAccount', { name, email, password, title: 'Mr', firstname: 'QA', lastname: 'Automation', address1: '123 Test Street', country: 'United States', state: 'California', city: 'Los Angeles', zipcode: '90001', mobile_number: '1234567890' });
  }
  deleteAccount(email: string, password: string): Promise<APIResponse> {
    return this.client.deleteForm('/api/deleteAccount', { email, password });
  }
  getByEmail(email: string): Promise<APIResponse> {
    return this.client.get(`/api/getUserDetailByEmail?email=${encodeURIComponent(email)}`);
  }
}
