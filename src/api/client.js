export const API_BASE_URL = 'https://api.practicesoftwaretesting.com';

export class ApiClient {
  constructor(request) {
    this.request = request;
  }

  // 15 s default: the live API can hang on some requests; fail fast with a clear error instead of waiting the full test timeout.
  async get(path, options = {}) {
    return this.request.get(`${API_BASE_URL}${path}`, {
      timeout: 15000,
      ...options,
    });
  }

  async post(path, data, options = {}) {
    return this.request.post(`${API_BASE_URL}${path}`, {
      timeout: 15000,
      ...options,
      data,
    });
  }
}
