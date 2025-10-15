# Bolttech Car Rental - Barcelona MVP

A modern car rental booking platform with seasonal pricing and smart conflict detection.

## Quick Start

```bash
# Start MongoDB + Backend
docker-compose up -d

# Start Frontend (in new terminal)
cd frontend && npm install && npm run dev
```

**Access:**
- Frontend: http://localhost:3001
- Backend API: http://localhost:3000
- API Docs: http://localhost:3000/api
- Health: http://localhost:3000/health

### Local Development (without Docker)

```bash
# Terminal 1: MongoDB
docker run -d -p 27017:27017 mongo:7.0

# Terminal 2: Backend
cd backend && npm install && npm run start:dev

# Terminal 3: Frontend
cd frontend && npm install && npm run dev
```

## What's Built

### User Stories

**✅ US1: Car Availability**
- Search available cars for date range
- Automatic seasonal pricing (peak/mid/off)
- Returns total price and average day price
- API: `GET /cars/availability?startDate=X&endDate=Y`

**✅ US2: Create Booking**
- Create booking with validation
- Prevents duplicate bookings (same user + overlapping dates)
- License validity enforcement
- API: `POST /bookings`

### Technical Stack

**Backend:** NestJS + MongoDB + Jest  
**Frontend:** Next.js + React + Tailwind CSS  
**Architecture:** Hexagonal + DDD + SOLID  
**Tests:** 37 passing (unit + integration + E2E)

## Project Structure

**For detailed backend info:** See [backend/README.md](./backend/README.md)  
**For detailed frontend info:** See [frontend/README.md](./frontend/README.md)  
**For architecture details:** See [ARCHITECTURE.md](./ARCHITECTURE.md)

## Testing

**Backend (37 tests):**
```bash
cd backend && npm test

# ✓ Domain value objects (28 tests)
# ✓ Application use cases (9 tests)
# ✓ E2E API tests (included)
```

**Frontend (12 tests for US1):**
```bash
cd frontend && npm test

# ✓ Component rendering
# ✓ Car display with pricing
# ✓ API integration
# ✓ Error handling
```

**Total: 49 passing tests**

## API Examples

```bash
# Get available cars
curl "http://localhost:3000/cars/availability?startDate=2024-06-01&endDate=2024-06-10"

# Create booking
curl -X POST http://localhost:3000/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-123",
    "carId": "YOUR_CAR_ID",
    "startDate": "2024-06-01",
    "endDate": "2024-06-10",
    "licenseNumber": "DL123456789",
    "licenseExpiryDate": "2026-12-31"
  }'
```

## Seeded Cars

Five cars auto-seeded on startup:

| Brand    | Model    | Stock | Peak    | Mid     | Off     |
|----------|----------|-------|---------|---------|---------|
| Toyota   | Yaris    | 3     | €98.43  | €76.89  | €53.65  |
| Seat     | Ibiza    | 5     | €85.12  | €65.73  | €46.85  |
| Nissan   | Qashqai  | 2     | €101.46 | €82.94  | €59.87  |
| Jaguar   | e-pace   | 1     | €120.54 | €91.35  | €70.27  |
| Mercedes | Vito     | 2     | €109.16 | €89.64  | €64.97  |

**Seasons:**
- Peak: June 1 - September 15
- Mid: March 1 - May 31, September 16 - October 31
- Off: November 1 - February 28

## Environment Variables

**Backend** (`.env`):
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/carental
NODE_ENV=development
```

**Frontend** (`.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## MVP Scope Limitations

This is an MVP. Not included:

**Authentication & User Management:**
- No authentication/authorization (userId is passed in requests)
- No user registration or profiles
- No JWT/session management

**Booking Management:**
- No date-aware availability (stock doesn't decrease based on overlapping bookings)
- No booking cancellation or modification
- No payment processing
- No email notifications

**Real-world consideration:** In production, car availability should check overlapping bookings:
```typescript
availableStock = totalStock - countOverlappingBookings(carId, dateRange)
```
Current implementation only checks `stock > 0` (static check).

**Other:**
- No admin panel
- No audit logging
- No rate limiting
