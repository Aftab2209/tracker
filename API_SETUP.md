# MongoDB & API Integration

## Setup Complete

### Environment Variables
- `MONGODB_URI` - MongoDB connection string (already configured)

### Database Connection
- Created MongoDB connection utility at `/lib/mongodb.ts`
- Uses mongoose for schema management
- Implements connection pooling and caching

### Data Model
Collection: `counters`
- _id: MongoDB ObjectId
- title: string
- emoji: string
- color: string (hex color code)
- type: 'product' | 'event' | 'habit' | 'career' | 'person' | 'custom'
- startDate: Date
- endDate: Date | null
- status: 'active' | 'closed'
- purchasePrice: number (optional, default 0)
- notes: string (optional, default '')
- createdAt: Date (auto-generated)
- updatedAt: Date (auto-generated)

## API Endpoints Implemented

### GET /api/counters
List all counters with basic info (id, title, status, type)

### GET /api/counters/:id
Get complete counter details including all fields

### POST /api/counters
Create a new counter
- Required: title, emoji, color, type, startDate
- Optional: purchasePrice, notes

### PATCH /api/counters/:id
Update counter fields (title, purchasePrice, notes, etc.)

### PATCH /api/counters/:id/close
Close a counter and set endDate
- Required: endDate

### DELETE /api/counters/:id
Permanently delete a counter

## Calculated Fields (Not Stored)
The following are calculated on the client from startDate, endDate, and purchasePrice:
- Elapsed days/months/years
- Hours/minutes/seconds elapsed
- Cost per day
- Cost per month
- Cost per year

## Frontend Integration
Update components to fetch from these API endpoints instead of using mock data.

Example:
```typescript
// Fetch all counters
const response = await fetch('/api/counters');
const counters = await response.json();

// Create a counter
const response = await fetch('/api/counters', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Sony WH-1000XM5',
    emoji: '🎧',
    color: '#FF9500',
    type: 'product',
    startDate: '2024-07-12',
    purchasePrice: 24990,
    notes: 'Purchased online'
  })
});
```
