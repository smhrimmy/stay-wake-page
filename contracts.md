# Stay Awake App - API Contracts & Integration Plan

## Overview
Modern "Stay Awake" productivity app with timer, background themes, wake lock, stats tracking, and ambient sounds.

## Current Mock Data (to be replaced with backend)

### 1. Background Themes (`mockData.js`)
**Mock Location:** `/app/frontend/src/mockData.js` - `backgroundThemes` array

**Data Structure:**
```javascript
{
  id: string,
  name: string,
  type: 'video' | 'image',
  url: string,
  thumbnail: string
}
```

**Backend Requirements:**
- Store background themes in MongoDB
- API to fetch all backgrounds
- API to add custom user-uploaded backgrounds
- CDN/storage for video/image files

---

### 2. User Preferences (localStorage → Backend)
**Current Storage:** Browser localStorage

**Data to persist:**
- Selected background theme
- UI theme (dark/light)
- Volume settings
- Selected ambient sound
- Notification preferences

**Backend Requirements:**
- User preferences collection
- Save/retrieve preferences per user
- Default preferences for new users

---

### 3. Timer Sessions & Statistics
**Mock Location:** `mockStats` array in mockData.js

**Data Structure:**
```javascript
{
  date: string,
  totalTime: number (seconds),
  sessions: number
}
```

**Backend Requirements:**
- Timer sessions collection
- Track each session: start time, end time, duration, mode (stopwatch/pomodoro)
- Generate daily/weekly/monthly statistics
- Calculate streaks and achievements

---

## API Endpoints to Implement

### Backgrounds
- `GET /api/backgrounds` - Fetch all available backgrounds
- `POST /api/backgrounds/custom` - Upload custom background (authenticated)
- `GET /api/backgrounds/:id` - Get specific background

### User Preferences
- `GET /api/user/preferences` - Get user preferences
- `PUT /api/user/preferences` - Update user preferences

### Timer Sessions
- `POST /api/sessions` - Create new timer session
- `PUT /api/sessions/:id` - Update session (end time)
- `GET /api/sessions/stats` - Get user statistics
  - Query params: `period` (day/week/month/year)
- `GET /api/sessions/history` - Get session history
  - Query params: `limit`, `offset`, `startDate`, `endDate`

### Ambient Sounds (Optional - if storing custom sounds)
- `GET /api/sounds` - Get available ambient sounds
- `POST /api/sounds/custom` - Upload custom sound

---

## MongoDB Collections

### 1. `backgrounds`
```javascript
{
  _id: ObjectId,
  name: String,
  type: String, // 'video' | 'image'
  url: String,
  thumbnail: String,
  isDefault: Boolean,
  userId: ObjectId (null for default backgrounds),
  createdAt: Date
}
```

### 2. `userPreferences`
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  selectedBackground: String,
  theme: String, // 'dark' | 'light'
  volume: Number,
  ambientSound: String,
  notifications: {
    sessionComplete: Boolean,
    breakReminders: Boolean
  },
  updatedAt: Date
}
```

### 3. `timerSessions`
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  mode: String, // 'stopwatch' | 'pomodoro'
  startTime: Date,
  endTime: Date,
  duration: Number, // in seconds
  backgroundUsed: String,
  completed: Boolean,
  date: String, // YYYY-MM-DD for easy querying
  createdAt: Date
}
```

---

## Frontend Integration Changes

### Files to Update:
1. **`App.js`** - Replace localStorage with API calls
2. **`BackgroundSelector.jsx`** - Fetch from API instead of mockData
3. **`StatsPanel.jsx`** - Fetch real stats from API
4. **`Timer.jsx`** - Send session data to backend on start/stop
5. **`SettingsPanel.jsx`** - Save settings to backend

### New API Service File:
Create `/app/frontend/src/services/api.js` for all API calls:
- `fetchBackgrounds()`
- `getUserPreferences()`
- `updateUserPreferences()`
- `createSession()`
- `endSession()`
- `fetchStats()`
- `fetchSessionHistory()`

---

## Authentication (Optional for MVP)
**Current:** No authentication (all data local)
**Backend:** 
- Option 1: Simple JWT auth with email/password
- Option 2: Google OAuth via Emergent integration
- Option 3: Anonymous user IDs (stored in localStorage) for MVP

**Recommendation:** Start with anonymous user IDs for MVP, add auth later

---

## Implementation Order

### Phase 1: Backend Foundation
1. Create MongoDB models
2. Implement basic CRUD endpoints
3. Seed default backgrounds

### Phase 2: Core Integration
1. Create API service layer in frontend
2. Replace background data with API calls
3. Implement preferences persistence

### Phase 3: Timer & Stats
1. Session tracking endpoints
2. Statistics calculation
3. History viewing

### Phase 4: Advanced Features
1. Custom background uploads
2. User authentication
3. Social features (optional)
4. Export data functionality

---

## Notes
- Wake Lock API is browser-native, no backend needed
- Video backgrounds: Consider using CDN or cloud storage (AWS S3, Cloudinary)
- Real-time updates: Consider WebSocket for live timer sync across tabs
- Offline support: Service workers + IndexedDB for offline functionality
