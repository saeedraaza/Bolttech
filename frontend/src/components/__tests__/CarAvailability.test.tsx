import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import CarAvailability from '../CarAvailability';
import { carService } from '@/services/api';

// Mock the API service
jest.mock('@/services/api', () => ({
  carService: {
    getAvailability: jest.fn(),
  },
}));

describe('CarAvailability Component - US1 Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Initial Render', () => {
    it('should render the search form with date inputs and search button', () => {
      render(<CarAvailability />);

      expect(screen.getByLabelText(/start date/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/end date/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /search available cars/i })).toBeInTheDocument();
    });

    it('should require both start and end date fields', () => {
      render(<CarAvailability />);

      const startDateInput = screen.getByLabelText(/start date/i);
      const endDateInput = screen.getByLabelText(/end date/i);

      expect(startDateInput).toBeRequired();
      expect(endDateInput).toBeRequired();
    });
  });

  describe('Search and Display Results - US1 Requirements', () => {
    it('should display all available cars when search is successful', async () => {
      const mockCars = [
        {
          id: '1',
          brand: 'Toyota',
          model: 'Yaris',
          stock: 3,
          totalPrice: 984.3,
          averageDayPrice: 98.43,
        },
        {
          id: '2',
          brand: 'Seat',
          model: 'Ibiza',
          stock: 5,
          totalPrice: 851.2,
          averageDayPrice: 85.12,
        },
      ];

      (carService.getAvailability as jest.Mock).mockResolvedValueOnce(mockCars);

      render(<CarAvailability />);

      const startDateInput = screen.getByLabelText(/start date/i);
      const endDateInput = screen.getByLabelText(/end date/i);
      const form = startDateInput.closest('form')!;

      fireEvent.change(startDateInput, { target: { value: '2024-06-01' } });
      fireEvent.change(endDateInput, { target: { value: '2024-06-10' } });
      fireEvent.submit(form);

      // Wait for cars to appear
      await waitFor(() => {
        expect(screen.getByText('Toyota Yaris')).toBeInTheDocument();
      });

      expect(screen.getByText('Seat Ibiza')).toBeInTheDocument();
      expect(screen.getByText(/available cars \(2\)/i)).toBeInTheDocument();
    });

    it('should display total price for each car (US1 requirement)', async () => {
      const mockCars = [
        {
          id: '1',
          brand: 'Toyota',
          model: 'Yaris',
          stock: 3,
          totalPrice: 984.30,
          averageDayPrice: 98.43,
        },
      ];

      (carService.getAvailability as jest.Mock).mockResolvedValueOnce(mockCars);

      render(<CarAvailability />);

      const startDateInput = screen.getByLabelText(/start date/i);
      const endDateInput = screen.getByLabelText(/end date/i);
      const form = startDateInput.closest('form')!;

      fireEvent.change(startDateInput, { target: { value: '2024-06-01' } });
      fireEvent.change(endDateInput, { target: { value: '2024-06-10' } });
      fireEvent.submit(form);

      await waitFor(() => {
        expect(screen.getByText('€984.30')).toBeInTheDocument();
      });
    });

    it('should display average day price for each car (US1 requirement)', async () => {
      const mockCars = [
        {
          id: '1',
          brand: 'Toyota',
          model: 'Yaris',
          stock: 3,
          totalPrice: 984.30,
          averageDayPrice: 98.43,
        },
      ];

      (carService.getAvailability as jest.Mock).mockResolvedValueOnce(mockCars);

      render(<CarAvailability />);

      const startDateInput = screen.getByLabelText(/start date/i);
      const endDateInput = screen.getByLabelText(/end date/i);
      const form = startDateInput.closest('form')!;

      fireEvent.change(startDateInput, { target: { value: '2024-06-01' } });
      fireEvent.change(endDateInput, { target: { value: '2024-06-10' } });
      fireEvent.submit(form);

      await waitFor(() => {
        expect(screen.getByText('€98.43')).toBeInTheDocument();
      });
    });

    it('should display car ID with copy functionality', async () => {
      const mockCars = [
        {
          id: 'car-abc-123',
          brand: 'Toyota',
          model: 'Yaris',
          stock: 3,
          totalPrice: 984.3,
          averageDayPrice: 98.43,
        },
      ];

      // Mock clipboard API
      Object.assign(navigator, {
        clipboard: {
          writeText: jest.fn().mockResolvedValue(undefined),
        },
      });

      (carService.getAvailability as jest.Mock).mockResolvedValueOnce(mockCars);

      render(<CarAvailability />);

      const startDateInput = screen.getByLabelText(/start date/i);
      const endDateInput = screen.getByLabelText(/end date/i);
      const form = startDateInput.closest('form')!;

      fireEvent.change(startDateInput, { target: { value: '2024-06-01' } });
      fireEvent.change(endDateInput, { target: { value: '2024-06-10' } });
      fireEvent.submit(form);

      await waitFor(() => {
        expect(screen.getByText('car-abc-123')).toBeInTheDocument();
      });

      const copyButton = screen.getByTitle(/copy to clipboard/i);
      fireEvent.click(copyButton);

      expect(navigator.clipboard.writeText).toHaveBeenCalledWith('car-abc-123');
    });

    it('should display stock information for each car', async () => {
      const mockCars = [
        {
          id: '1',
          brand: 'Toyota',
          model: 'Yaris',
          stock: 3,
          totalPrice: 984.3,
          averageDayPrice: 98.43,
        },
      ];

      (carService.getAvailability as jest.Mock).mockResolvedValueOnce(mockCars);

      render(<CarAvailability />);

      const startDateInput = screen.getByLabelText(/start date/i);
      const endDateInput = screen.getByLabelText(/end date/i);
      const form = startDateInput.closest('form')!;

      fireEvent.change(startDateInput, { target: { value: '2024-06-01' } });
      fireEvent.change(endDateInput, { target: { value: '2024-06-10' } });
      fireEvent.submit(form);

      await waitFor(() => {
        expect(screen.getByText(/3 cars available/i)).toBeInTheDocument();
      });
    });

    it('should show "In Stock" badge for cars with stock > 2', async () => {
      const mockCars = [
        {
          id: '1',
          brand: 'Seat',
          model: 'Ibiza',
          stock: 5,
          totalPrice: 851.2,
          averageDayPrice: 85.12,
        },
      ];

      (carService.getAvailability as jest.Mock).mockResolvedValueOnce(mockCars);

      render(<CarAvailability />);

      const startDateInput = screen.getByLabelText(/start date/i);
      const endDateInput = screen.getByLabelText(/end date/i);
      const form = startDateInput.closest('form')!;

      fireEvent.change(startDateInput, { target: { value: '2024-06-01' } });
      fireEvent.change(endDateInput, { target: { value: '2024-06-10' } });
      fireEvent.submit(form);

      await waitFor(() => {
        expect(screen.getByText(/in stock/i)).toBeInTheDocument();
      });
    });

    it('should show "Limited Stock" badge for cars with stock <= 2', async () => {
      const mockCars = [
        {
          id: '1',
          brand: 'Nissan',
          model: 'Qashqai',
          stock: 2,
          totalPrice: 1014.6,
          averageDayPrice: 101.46,
        },
      ];

      (carService.getAvailability as jest.Mock).mockResolvedValueOnce(mockCars);

      render(<CarAvailability />);

      const startDateInput = screen.getByLabelText(/start date/i);
      const endDateInput = screen.getByLabelText(/end date/i);
      const form = startDateInput.closest('form')!;

      fireEvent.change(startDateInput, { target: { value: '2024-06-01' } });
      fireEvent.change(endDateInput, { target: { value: '2024-06-10' } });
      fireEvent.submit(form);

      await waitFor(() => {
        expect(screen.getByText(/limited stock/i)).toBeInTheDocument();
      });
    });
  });

  describe('Error Handling', () => {
    it('should display error message when API call fails', async () => {
      const errorMessage = 'Failed to fetch cars';
      (carService.getAvailability as jest.Mock).mockRejectedValueOnce(new Error(errorMessage));

      render(<CarAvailability />);

      const startDateInput = screen.getByLabelText(/start date/i);
      const endDateInput = screen.getByLabelText(/end date/i);
      const form = startDateInput.closest('form')!;

      fireEvent.change(startDateInput, { target: { value: '2024-06-01' } });
      fireEvent.change(endDateInput, { target: { value: '2024-06-10' } });
      fireEvent.submit(form);

      await waitFor(() => {
        expect(screen.getByText(/error/i)).toBeInTheDocument();
        expect(screen.getByText(errorMessage)).toBeInTheDocument();
      });
    });

    it('should display message when no cars are available', async () => {
      (carService.getAvailability as jest.Mock).mockResolvedValueOnce([]);

      render(<CarAvailability />);

      const startDateInput = screen.getByLabelText(/start date/i);
      const endDateInput = screen.getByLabelText(/end date/i);
      const form = startDateInput.closest('form')!;

      fireEvent.change(startDateInput, { target: { value: '2024-06-01' } });
      fireEvent.change(endDateInput, { target: { value: '2024-06-10' } });
      fireEvent.submit(form);

      await waitFor(() => {
        expect(screen.getByText(/no cars available/i)).toBeInTheDocument();
      });
    });
  });

  describe('API Integration', () => {
    it('should call carService.getAvailability with correct date parameters', async () => {
      (carService.getAvailability as jest.Mock).mockResolvedValueOnce([]);

      render(<CarAvailability />);

      const startDateInput = screen.getByLabelText(/start date/i);
      const endDateInput = screen.getByLabelText(/end date/i);
      const form = startDateInput.closest('form')!;

      fireEvent.change(startDateInput, { target: { value: '2024-06-01' } });
      fireEvent.change(endDateInput, { target: { value: '2024-06-10' } });
      fireEvent.submit(form);

      await waitFor(() => {
        expect(carService.getAvailability).toHaveBeenCalledWith('2024-06-01', '2024-06-10');
      });
    });
  });
});
