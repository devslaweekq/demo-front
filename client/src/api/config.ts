import axios, { AxiosInstance } from 'axios';

const DEFAULT_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const API_PREFIX = '/api/v1/demo';

export const createApiInstance = (baseUrl: string = DEFAULT_BASE_URL): AxiosInstance => {
  const instance = axios.create({
    baseURL: baseUrl,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  instance.interceptors.request.use(
    (config) => config,
    (error) => {
      console.error('[API Request Error]', error);

      return Promise.reject(error);
    },
  );

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      console.error('[API Response Error]', error.response?.status, error.message);

      return Promise.reject(error);
    },
  );

  return instance;
};

export const apiInstance = createApiInstance();

export const API_ENDPOINTS = {
  ORDERS: `${API_PREFIX}/orders`,
  SET_ORDER_STATUS: (clientId: string, orderId: string, status: string) =>
    `${API_PREFIX}/client/${clientId}/order/${orderId}/set_status?status=${status}`,
  GET_ROUTE_TRACK: (clientId: string, orderId: string) => `${API_PREFIX}/client/${clientId}/order/${orderId}/sharedroutetrack`,
};

export { API_PREFIX };
