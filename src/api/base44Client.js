// Base64 Client for API communication
class Base64Client {
  constructor(baseURL = '') {
    this.baseURL = baseURL;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
  }

  // Encode data to base64
  encode(data) {
    try {
      const jsonString = JSON.stringify(data);
      return btoa(unescape(encodeURIComponent(jsonString)));
    } catch (error) {
      console.error('Encoding error:', error);
      throw new Error('Failed to encode data');
    }
  }

  // Decode base64 data
  decode(encodedData) {
    try {
      const jsonString = decodeURIComponent(escape(atob(encodedData)));
      return JSON.parse(jsonString);
    } catch (error) {
      console.error('Decoding error:', error);
      throw new Error('Failed to decode data');
    }
  }

  // Make HTTP request with base64 encoding
  async request(method, endpoint, data = null, headers = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const requestHeaders = { ...this.defaultHeaders, ...headers };

    let body = null;
    if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      body = this.encode(data);
    }

    try {
      const response = await fetch(url, {
        method,
        headers: requestHeaders,
        body
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseText = await response.text();
      if (responseText) {
        return this.decode(responseText);
      }

      return null;
    } catch (error) {
      console.error('Request failed:', error);
      throw error;
    }
  }

  // GET request
  async get(endpoint, headers = {}) {
    return this.request('GET', endpoint, null, headers);
  }

  // POST request
  async post(endpoint, data, headers = {}) {
    return this.request('POST', endpoint, data, headers);
  }

  // PUT request
  async put(endpoint, data, headers = {}) {
    return this.request('PUT', endpoint, data, headers);
  }

  // DELETE request
  async delete(endpoint, headers = {}) {
    return this.request('DELETE', endpoint, null, headers);
  }

  // PATCH request
  async patch(endpoint, data, headers = {}) {
    return this.request('PATCH', endpoint, data, headers);
  }
}

// Create and export default instance
const base64Client = new Base64Client('/api');

export default base64Client;
export { Base64Client };