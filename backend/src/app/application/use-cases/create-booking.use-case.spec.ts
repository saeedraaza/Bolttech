import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { CreateBookingUseCase } from './create-booking.use-case';
import { BookingRepositoryPort } from '../ports/booking.repository.port';
import { CarRepositoryPort } from '../ports/car.repository.port';
import { CreateBookingCommand } from '../dtos/create-booking.dto';
import { Car } from '../../domain/entities/car.entity';
import { Price } from '../../domain/value-objects/price.value-object';

describe('CreateBookingUseCase', () => {
  let useCase: CreateBookingUseCase;
  let mockBookingRepository: jest.Mocked<BookingRepositoryPort>;
  let mockCarRepository: jest.Mocked<CarRepositoryPort>;

  beforeEach(async () => {
    mockBookingRepository = {
      save: jest.fn(),
      findByUserAndDateRange: jest.fn(),
    };

    mockCarRepository = {
      findAll: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateBookingUseCase,
        {
          provide: 'BookingRepositoryPort',
          useValue: mockBookingRepository,
        },
        {
          provide: 'CarRepositoryPort',
          useValue: mockCarRepository,
        },
      ],
    }).compile();

    useCase = module.get<CreateBookingUseCase>(CreateBookingUseCase);
  });

  it('should create booking successfully', async () => {
    const mockCar = new Car(
      'car-1',
      'Toyota',
      'Yaris',
      3,
      Price.fromAmount(98.43),
      Price.fromAmount(76.89),
      Price.fromAmount(53.65),
    );

    mockCarRepository.findAll.mockResolvedValue([mockCar]);
    mockBookingRepository.findByUserAndDateRange.mockResolvedValue([]);
    mockBookingRepository.save.mockImplementation((booking) => Promise.resolve(booking));

    const command = new CreateBookingCommand(
      'user-1',
      'car-1',
      new Date('2024-06-01'),
      new Date('2024-06-10'),
      'DL123456',
      new Date('2026-12-31'),
    );

    const result = await useCase.execute(command);

    expect(result.userId).toBe('user-1');
    expect(result.carId).toBe('car-1');
    expect(result.totalPrice).toBeCloseTo(984.3, 1);
    expect(mockBookingRepository.save).toHaveBeenCalled();
  });

  it('should throw NotFoundException when car does not exist', async () => {
    mockCarRepository.findAll.mockResolvedValue([]);

    const command = new CreateBookingCommand(
      'user-1',
      'non-existent-car',
      new Date('2024-06-01'),
      new Date('2024-06-10'),
      'DL123456',
      new Date('2026-12-31'),
    );

    await expect(useCase.execute(command)).rejects.toThrow(NotFoundException);
    await expect(useCase.execute(command)).rejects.toThrow('Car with id non-existent-car not found');
  });

  it('should throw ConflictException when car is not available', async () => {
    const mockCar = new Car(
      'car-1',
      'Toyota',
      'Yaris',
      0,
      Price.fromAmount(98.43),
      Price.fromAmount(76.89),
      Price.fromAmount(53.65),
    );
    mockCarRepository.findAll.mockResolvedValue([mockCar]);

    const command = new CreateBookingCommand(
      'user-1',
      'car-1',
      new Date('2024-06-01'),
      new Date('2024-06-10'),
      'DL123456',
      new Date('2026-12-31'),
    );

    await expect(useCase.execute(command)).rejects.toThrow(ConflictException);
    await expect(useCase.execute(command)).rejects.toThrow('Car car-1 is not available');
  });

  it('should throw ConflictException when user has overlapping booking', async () => {
    const mockCar = new Car(
      'car-1',
      'Toyota',
      'Yaris',
      3,
      Price.fromAmount(98.43),
      Price.fromAmount(76.89),
      Price.fromAmount(53.65),
    );
    mockCarRepository.findAll.mockResolvedValue([mockCar]);
    mockBookingRepository.findByUserAndDateRange.mockResolvedValue([{} as any]);

    const command = new CreateBookingCommand(
      'user-1',
      'car-1',
      new Date('2024-06-01'),
      new Date('2024-06-10'),
      'DL123456',
      new Date('2026-12-31'),
    );

    await expect(useCase.execute(command)).rejects.toThrow(ConflictException);
    await expect(useCase.execute(command)).rejects.toThrow('User already has a booking on the same dates');
  });

  it('should throw error when license expires before booking ends', async () => {
    const mockCar = new Car(
      'car-1',
      'Toyota',
      'Yaris',
      3,
      Price.fromAmount(98.43),
      Price.fromAmount(76.89),
      Price.fromAmount(53.65),
    );
    mockCarRepository.findAll.mockResolvedValue([mockCar]);
    mockBookingRepository.findByUserAndDateRange.mockResolvedValue([]);

    const command = new CreateBookingCommand(
      'user-1',
      'car-1',
      new Date('2024-06-01'),
      new Date('2024-06-10'),
      'DL123456',
      new Date('2024-06-05'),
    );

    await expect(useCase.execute(command)).rejects.toThrow('Driving license must be valid through all booking period');
  });
});

