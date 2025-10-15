import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Bookings API (e2e)', () => {
  let app: INestApplication;
  let carId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();

    // Get a car ID for testing
    const carsResponse = await request(app.getHttpServer())
      .get('/cars/availability')
      .query({ startDate: '2024-07-01', endDate: '2024-07-10' });
    carId = carsResponse.body[0].id;
  });

  afterAll(async () => {
    await app.close();
  });

  describe('/bookings (POST)', () => {
    it('should create a booking successfully', () => {
      return request(app.getHttpServer())
        .post('/bookings')
        .send({
          userId: 'test-user-e2e-1',
          carId,
          startDate: '2024-07-01',
          endDate: '2024-07-10',
          licenseNumber: 'DL987654321',
          licenseExpiryDate: '2026-12-31',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.userId).toBe('test-user-e2e-1');
          expect(res.body.carId).toBe(carId);
          expect(res.body).toHaveProperty('totalPrice');
          expect(res.body.totalPrice).toBeGreaterThan(0);
        });
    });

    it('should return 409 for overlapping booking', async () => {
      return request(app.getHttpServer())
        .post('/bookings')
        .send({
          userId: 'test-user-e2e-1',
          carId,
          startDate: '2024-07-05',
          endDate: '2024-07-15',
          licenseNumber: 'DL987654321',
          licenseExpiryDate: '2026-12-31',
        })
        .expect(409)
        .expect((res) => {
          expect(res.body.message).toContain('User already has a booking on the same dates');
        });
    });

    it('should return 404 for non-existent car', () => {
      return request(app.getHttpServer())
        .post('/bookings')
        .send({
          userId: 'test-user-e2e-2',
          carId: '000000000000000000000000',
          startDate: '2024-08-01',
          endDate: '2024-08-10',
          licenseNumber: 'DL111111111',
          licenseExpiryDate: '2026-12-31',
        })
        .expect(404);
    });

    it('should return 400 for missing required fields', () => {
      return request(app.getHttpServer())
        .post('/bookings')
        .send({
          userId: 'test-user-e2e-3',
          startDate: '2024-08-01',
        })
        .expect(400);
    });

    it('should return 400 for invalid date format', () => {
      return request(app.getHttpServer())
        .post('/bookings')
        .send({
          userId: 'test-user-e2e-4',
          carId,
          startDate: 'invalid-date',
          endDate: '2024-08-10',
          licenseNumber: 'DL222222222',
          licenseExpiryDate: '2026-12-31',
        })
        .expect(400);
    });
  });
});

