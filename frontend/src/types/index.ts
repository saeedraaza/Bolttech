export interface CarAvailability {
  id: string;
  brand: string;
  model: string;
  stock: number;
  totalPrice: number;
  averageDayPrice: number;
}

export interface BookingRequest {
  userId: string;
  carId: string;
  startDate: string;
  endDate: string;
  licenseNumber: string;
  licenseExpiryDate: string;
}

export interface BookingResponse {
  id: string;
  userId: string;
  carId: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  createdAt: string;
}

export interface ApiError {
  statusCode: number;
  message: string | string[];
  error: string;
}

