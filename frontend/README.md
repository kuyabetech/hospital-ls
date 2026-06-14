# Hospital Locator Frontend - Setup Guide

## Quick Start

### Prerequisites
- Node.js v14 or higher
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
cp .env.example .env
```

3. Add your Google Maps API key to `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

4. Start development server:
```bash
npm start
```

Frontend will run on http://localhost:3000

## Available Scripts

### `npm start`
Runs the app in development mode.

### `npm build`
Builds the app for production.

### `npm test`
Runs the test suite.

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Layout/         # Navbar, Footer, ProtectedRoute
│   ├── UI/             # Loader, ErrorBoundary, Toast
│   ├── Map/            # Google Map integration
│   └── Hospital/       # Hospital card and filters
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── HospitalDetails.jsx
│   ├── SearchResults.jsx
│   ├── UserProfile.jsx
│   ├── Contact.jsx
│   ├── NotFound.jsx
│   └── admin/          # Admin pages
├── context/            # React Context
│   ├── AuthContext.jsx
│   └── ThemeContext.jsx
├── services/           # API services
│   ├── api.js
│   ├── authService.js
│   ├── hospitalService.js
│   ├── reviewService.js
│   └── mapService.js
├── styles/             # Global styles
│   └── globals.css
├── utils/              # Utility functions
│   └── constants.js
├── App.js              # Root component
└── index.js            # Entry point
```

## Key Features

### Authentication
- User registration and login with JWT
- Protected routes for authenticated users
- Admin-only routes
- Token management with localStorage

### Hospital Management
- Search hospitals by name, category, location
- Filter by emergency services
- Sort by distance, rating, or reviews
- Pagination support

### Maps Integration
- Google Maps with hospital markers
- Marker color coding (red for emergency, green for standard)
- Hospital info windows with quick details
- Route directions integration
- User location detection

### User Features
- User profiles with editable information
- Review system with star ratings
- View personal review history
- Dark/Light mode toggle

### Admin Features
- Dashboard with statistics
- Hospital CRUD operations
- User management
- Review moderation

## Component Guide

### Navbar
Main navigation with:
- Logo and links
- Theme toggle (dark/light mode)
- User dropdown menu
- Admin link (if admin user)

### HospitalCard
Displays hospital information with:
- Image
- Name and category
- Star rating
- Distance from user
- Emergency indicator
- Quick action buttons

### GoogleMap
Interactive map component with:
- Hospital markers
- User location marker
- Info windows
- Directions button

### ProtectedRoute
Guards routes that require authentication or admin privileges.

## Styling

The project uses Tailwind CSS for styling. Key features:
- Dark mode support
- Responsive design
- Utility-first approach
- Custom color theme

## API Integration

All API calls are made through the `services/api.js` axios instance, which:
- Automatically includes JWT token in headers
- Handles 401 errors by redirecting to login
- Manages base URL configuration

## Environment Variables

Required environment variables in `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_API_KEY=your-api-key
```

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Run `npm run build`
2. Deploy the `build` folder to Netlify

### Environment Variables for Production
Set the following in your hosting platform:
- `REACT_APP_API_URL` - Your backend API URL
- `REACT_APP_GOOGLE_MAPS_API_KEY` - Your Google Maps API key

## Troubleshooting

### Issue: API requests return 401
- Check if token is stored in localStorage
- Verify backend is running
- Check API URL in .env file

### Issue: Google Maps not displaying
- Verify API key in .env
- Ensure Maps JavaScript API is enabled
- Check for typos in API key

### Issue: Dark mode not working
- Clear browser localStorage
- Hard refresh (Ctrl+Shift+R)
- Check ThemeContext provider

### Issue: CORS errors
- Verify backend CORS configuration
- Check frontend URL matches backend whitelist
- Try accessing via localhost instead of IP
