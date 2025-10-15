# Bolttech Car Rental - Backend

NestJS REST API for car rental bookings with hexagonal architecture.

## Development

```bash
# Install
npm install

# Run (watch mode)
npm run start:dev

# Build
npm run build

# Production
npm run start:prod
```

## Testing

```bash
# All tests
npm test

# Unit tests only
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:cov
```

## Endpoints

### GET /cars/availability
Query params: `startDate`, `endDate` (ISO 8601 format)

Returns available cars with pricing.

### POST /bookings
Body:
```json
{
  "userId": "string",
  "carId": "string",
  "startDate": "string",
  "endDate": "string",
  "licenseNumber": "string",
  "licenseExpiryDate": "string"
}
```

## Architecture

Four-layer structure:
1. **Domain**: Business entities and rules
2. **Application**: Use cases (business workflows)
3. **Infrastructure**: Database, external services
4. **Presentation**: REST controllers

All dependencies point inward. Domain has zero external dependencies.

