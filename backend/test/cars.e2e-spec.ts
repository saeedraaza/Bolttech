import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Cars API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('/cars/availability (GET)', () => {
    it('should return available cars for valid date range', () => {
      return request(app.getHttpServer())
        .get('/cars/availability')
        .query({ startDate: '2024-06-01', endDate: '2024-06-10' })
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThan(0);
          expect(res.body[0]).toHaveProperty('id');
          expect(res.body[0]).toHaveProperty('brand');
          expect(res.body[0]).toHaveProperty('model');
          expect(res.body[0]).toHaveProperty('stock');
          expect(res.body[0]).toHaveProperty('totalPrice');
          expect(res.body[0]).toHaveProperty('averageDayPrice');
        });
    });

    it('should calculate correct pricing for peak season', () => {
      return request(app.getHttpServer())
        .get('/cars/availability')
        .query({ startDate: '2024-06-01', endDate: '2024-06-10' })
        .expect(200)
        .expect((res) => {
          const toyotaYaris = res.body.find(
            (car: any) => car.brand === 'Toyota' && car.model === 'Yaris',
          );
          expect(toyotaYaris).toBeDefined();
          expect(toyotaYaris.totalPrice).toBeCloseTo(984.3, 1);
          expect(toyotaYaris.averageDayPrice).toBeCloseTo(98.43, 2);
        });
    });

    it('should return 400 for invalid date format', () => {
      return request(app.getHttpServer())
        .get('/cars/availability')
        .query({ startDate: 'invalid', endDate: '2024-06-10' })
        .expect(400);
    });

    it('should return 400 for missing startDate', () => {
      return request(app.getHttpServer())
        .get('/cars/availability')
        .query({ endDate: '2024-06-10' })
        .expect(400);
    });

    it('should return 400 for missing endDate', () => {
      return request(app.getHttpServer())
        .get('/cars/availability')
        .query({ startDate: '2024-06-01' })
        .expect(400);
    });
  });
});

