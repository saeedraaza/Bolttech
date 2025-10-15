# Architecture Documentation

## Overview

This project follows **Hexagonal Architecture** (Ports & Adapters) with **Domain-Driven Design** principles.

## Core Principles

### 1. Hexagonal Architecture

**Rule:** Dependencies point inward. Domain has no external dependencies.

### 2. Layer Responsibilities

**Domain** (`backend/src/app/domain/`)
- Business entities (`Car`, `Booking`)
- Value objects (`Season`, `Price`, `DateRange`, `DrivingLicense`)
- Business rules enforcement
- **No** NestJS, MongoDB, or HTTP knowledge

**Application** (`backend/src/app/application/`)
- Use cases (`GetAvailableCarsUseCase`, `CreateBookingUseCase`)
- Repository port interfaces (contracts)
- DTOs for use case input/output
- Orchestrates domain objects

**Infrastructure** (`backend/src/app/infrastructure/`)
- MongoDB schemas and repositories
- Implements repository ports
- Database seeding
- External service integrations

**Presentation** (`backend/src/app/presentation/`)
- REST controllers
- Request/response DTOs
- HTTP validation
- Swagger documentation

## Key Design Patterns

### Repository Pattern
```typescript
// Port (interface) - in application layer
interface CarRepositoryPort {
  findAll(): Promise<Car[]>;
}

// Adapter (implementation) - in infrastructure layer
class CarRepository implements CarRepositoryPort {
  constructor(@InjectModel(CarDocument.name) private model: Model<CarDocument>) {}
  
  async findAll(): Promise<Car[]> {
    const docs = await this.model.find().exec();
    return docs.map(doc => this.toDomain(doc));
  }
}
```

### Value Objects
Encapsulate business logic and prevent invalid states:

```typescript
// Season detection
const season = Season.fromDate(new Date('2024-06-15'));
const price = car.getPriceForSeason(season);

// Date overlap detection
const range1 = DateRange.create(startDate, endDate);
const range2 = DateRange.create(existingStart, existingEnd);
if (range1.overlaps(range2)) { /* conflict */ }

// License validation
const license = DrivingLicense.create(number, expiryDate);
if (!license.isValidForPeriod(bookingRange)) { /* invalid */ }
```

### Dependency Injection
```typescript
@Injectable()
class GetAvailableCarsUseCase {
  constructor(
    @Inject('CarRepositoryPort')
    private readonly carRepository: CarRepositoryPort,
  ) {}
}

// Wired in PresentationModule
{
  provide: 'CarRepositoryPort',
  useExisting: CarRepository,
}
```

## Business Rules Implementation

### 1. Seasonal Pricing
**Location:** `Season` value object

```typescript
Season.fromDate(date: Date): Season
```

- Peak: June 1 - September 15
- Mid: March 1 - May 31, September 16 - October 31
- Off: November 1 - February 28

### 2. Booking Conflicts
**Location:** `CreateBookingUseCase` + `BookingRepository`

Prevention logic:
1. Query overlapping bookings for user
2. Check: `startDate <= existingEndDate && endDate >= existingStartDate`
3. Reject if overlap found

### 3. License Validation
**Location:** `DrivingLicense` value object + `Booking` entity

Rules:
- License number cannot be empty
- Expiry date must be >= booking end date
- Validated in `Booking` constructor

## SOLID Principles Applied

**Single Responsibility**
- `Season`: Only date-to-season mapping
- `Booking`: Only booking validation
- `CarRepository`: Only data access

**Open/Closed**
- New repositories can be added without modifying existing code
- New use cases don't affect existing ones

**Liskov Substitution**
- Any `CarRepositoryPort` implementation can replace another
- Tests use in-memory implementations

**Interface Segregation**
- Small, focused interfaces
- `CarRepositoryPort` only has methods needed by car use cases

**Dependency Inversion**
- Use cases depend on abstractions (`*RepositoryPort`)
- Concrete implementations injected at runtime

## Testing Strategy

### Domain Tests (Unit)
Test value objects and entities in isolation:

```typescript
describe('Season', () => {
  it('should detect peak season for June 1', () => {
    const season = Season.fromDate(new Date('2024-06-01'));
    expect(season.getType()).toBe(SeasonType.PEAK);
  });
});
```

### Application Tests (Integration)
Test use cases with mocked repositories:

```typescript
describe('GetAvailableCarsUseCase', () => {
  let useCase: GetAvailableCarsUseCase;
  let mockRepo: jest.Mocked<CarRepositoryPort>;

  it('should calculate total price across seasons', async () => {
    mockRepo.findAll.mockResolvedValue([mockCar]);
    const result = await useCase.execute(query);
    expect(result[0].totalPrice).toBeCloseTo(984.3, 2);
  });
});
```

### E2E Tests (Full Stack)
Test HTTP endpoints with real database:

```typescript
describe('/cars/availability', () => {
  it('should return 200 with available cars', () => {
    return request(app.getHttpServer())
      .get('/cars/availability?startDate=2024-06-01&endDate=2024-06-10')
      .expect(200)
      .expect(res => expect(res.body.length).toBeGreaterThan(0));
  });
});
```

## Technology Choices

**NestJS**
- Enterprise-grade Node.js framework
- Built-in DI container
- Excellent testing utilities
- TypeScript first-class support

**MongoDB**
- Flexible schema for MVP
- Good date range query support
- Easy deployment

**Next.js**
- Server-side rendering
- Built-in routing
- Modern React features

## Known Limitations (MVP Scope)

### 1. Static Car Availability
**Current:** Cars shown if `stock > 0`, ignoring existing bookings.

**Issue:** Multiple users can book the same car for overlapping dates until physical stock is exhausted.

**Production Fix:**
```typescript
// In GetAvailableCarsUseCase
for each car:
  overlappingBookings = await bookingRepo.countOverlapping(car.id, dateRange)
  availableStock = car.stock - overlappingBookings
  if (availableStock > 0) showCar()
```

### 2. No Authentication
**Current:** `userId` passed in request body.

**Production Fix:** Extract from JWT token in auth middleware:
```typescript
const userId = req.user.id; // from decoded JWT
```

### 3. No Booking Modifications
Cannot cancel or modify bookings after creation. Would need:
- `DELETE /bookings/:id` endpoint
- Stock recalculation on cancellation
- Refund logic (if payments implemented)

## Production Improvements

For production deployment, consider:

**Caching**
- Redis for car availability queries (5min TTL)
- Query result caching

**Database**
- Indexes on `userId + startDate + endDate`
- Read replicas for scaling

**Observability**
- Structured logging (Winston)
- Distributed tracing (OpenTelemetry)
- Metrics (Prometheus)

**Security**
- JWT authentication
- Rate limiting
- Input sanitization
- HTTPS/SSL

**Scalability**
- Horizontal scaling with load balancer
- Separate read/write databases (CQRS)
- Event-driven architecture for bookings
