import axios, { AxiosError } from 'axios';
import { CarAvailability, BookingRequest, BookingResponse, ApiError } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const carService = {
  async getAvailability(startDate: string, endDate: string): Promise<CarAvailability[]> {
    try {
      const response = await api.get<CarAvailability[]>('/cars/availability', {
        params: { startDate, endDate },
      });
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },
};

export const bookingService = {
  async createBooking(booking: BookingRequest): Promise<BookingResponse> {
    try {
      const response = await api.post<BookingResponse>('/bookings', booking);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },
};

function handleApiError(error: unknown): Error {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiError>;
    if (axiosError.response?.data) {
      const apiError = axiosError.response.data;
      const message = Array.isArray(apiError.message)
        ? apiError.message.join(', ')
        : apiError.message;
      return new Error(message || 'An error occurred');
    }
    return new Error(axiosError.message);
  }
  return new Error('An unexpected error occurred');
}

export default api;

