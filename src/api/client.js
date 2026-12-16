export const API_BASE_URL = 'https://api.practicesoftwaretesting.com';

export class ApiClient {
  constructor(request) {
    this.request = request;
  }

  async get(path, options = {}) {
    return this.request.get(`${API_BASE_URL}${path}`, options);
  }

  async post(path, data, options = {}) {
    return this.request.post(`${API_BASE_URL}${path}`, {
      ...options,
      data,
    });
  }
}
