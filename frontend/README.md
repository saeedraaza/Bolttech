# Bolttech Car Rental - Frontend

Next.js 14 UI for browsing cars and creating bookings.

## Development

```bash
# Install
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests
npm test
```

Access at: http://localhost:3001

## Features

- **Car Availability**: Search cars by date range with seasonal pricing
- **Booking Form**: Create bookings with validation
- **Responsive UI**: Works on mobile and desktop
- **Error Handling**: Clear user feedback

## Configuration

Set API URL in `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Axios for API calls
- date-fns for date formatting

