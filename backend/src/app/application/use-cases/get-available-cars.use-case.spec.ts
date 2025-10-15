import { Test, TestingModule } from '@nestjs/testing';
import { GetAvailableCarsUseCase } from './get-available-cars.use-case';
import { CarRepositoryPort } from '../ports/car.repository.port';
import { Car } from '../../domain/entities/car.entity';
import { Price } from '../../domain/value-objects/price.value-object';
import { GetAvailableCarsQuery } from '../dtos/get-available-cars.dto';

describe('GetAvailableCarsUseCase', () => {
  let useCase: GetAvailableCarsUseCase;
  let mockRepository: jest.Mocked<CarRepositoryPort>;

  beforeEach(async () => {
    mockRepository = {
      findAll: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GetAvailableCarsUseCase,
        {
          provide: 'CarRepositoryPort',
          useValue: mockRepository,
        },
      ],
    }).compile();

    useCase = module.get<GetAvailableCarsUseCase>(GetAvailableCarsUseCase);
  });

  it('should return available cars with pricing for peak season', async () => {
    const mockCar = new Car(
      '1',
      'Toyota',
      'Yaris',
      3,
      Price.fromAmount(98.43),
      Price.fromAmount(76.89),
      Price.fromAmount(53.65),
    );

    mockRepository.findAll.mockResolvedValue([mockCar]);

    const query = new GetAvailableCarsQuery(
      new Date('2024-06-01'),
      new Date('2024-06-10'),
    );

    const result = await useCase.execute(query);

    expect(result).toHaveLength(1);
    expect(result[0].brand).toBe('Toyota');
    expect(result[0].model).toBe('Yaris');
    expect(result[0].stock).toBe(3);
    expect(result[0].totalPrice).toBeCloseTo(984.3, 2);
    expect(result[0].averageDayPrice).toBeCloseTo(98.43, 2);
  });

  it('should filter out cars with no stock', async () => {
    const availableCar = new Car(
      '1',
      'Toyota',
      'Yaris',
      3,
      Price.fromAmount(98.43),
      Price.fromAmount(76.89),
      Price.fromAmount(53.65),
    );
    const unavailableCar = new Car(
      '2',
      'Nissan',
      'Qashqai',
      0,
      Price.fromAmount(101.46),
      Price.fromAmount(82.94),
      Price.fromAmount(59.87),
    );

    mockRepository.findAll.mockResolvedValue([availableCar, unavailableCar]);

    const query = new GetAvailableCarsQuery(
      new Date('2024-06-01'),
      new Date('2024-06-10'),
    );
    const result = await useCase.execute(query);

    expect(result).toHaveLength(1);
    expect(result[0].brand).toBe('Toyota');
  });

  it('should calculate price across different seasons', async () => {
    const mockCar = new Car(
      '1',
      'Toyota',
      'Yaris',
      3,
      Price.fromAmount(100), // peak
      Price.fromAmount(80), // mid
      Price.fromAmount(60), // off
    );

    mockRepository.findAll.mockResolvedValue([mockCar]);

    // Sept 10-20: 6 days peak (10-15) + 5 days mid (16-20)
    const query = new GetAvailableCarsQuery(
      new Date('2024-09-10'),
      new Date('2024-09-20'),
    );

    const result = await useCase.execute(query);

    expect(result).toHaveLength(1);
    const expectedTotal = 6 * 100 + 5 * 80; // 600 + 400 = 1000
    expect(result[0].totalPrice).toBe(expectedTotal);
  });

  it('should return empty array when no cars are available', async () => {
    mockRepository.findAll.mockResolvedValue([]);

    const query = new GetAvailableCarsQuery(
      new Date('2024-06-01'),
      new Date('2024-06-10'),
    );
    const result = await useCase.execute(query);

    expect(result).toHaveLength(0);
  });
});

