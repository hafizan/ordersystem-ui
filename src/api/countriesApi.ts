import client from './client';
import type { ApiResponse, CountryResponse } from '../types';

export const listCountries = () =>
  client.get<ApiResponse<CountryResponse[]>>('/countries');
