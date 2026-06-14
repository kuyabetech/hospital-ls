# Hospital Locator Backend - Setup Guide

## Quick Start

### Prerequisites
- Node.js v14 or higher
- MySQL Server (local or remote)
- Postman (for testing - optional)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
cp .env.example .env
```

3. Update `.env` with your settings:
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=hospital_locator_system
JWT_SECRET=your-super-secret-jwt-key
GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

4. Create database:
```bash
mysql -u root -p < ../database/hospital_locator_system.sql
```

5. Start server:
```bash
npm run dev
# or
npm start
```

Server will run on http://localhost:5000

## Available Scripts

### `npm start`
Runs the server in production mode.

### `npm run dev`
Runs the server in development mode with auto-reload (requires nodemon).

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MySQL connection pool
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── hospitalController.js
│   │   ├── categoryController.js
│   │   ├── reviewController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   ├── validation.js        # Input validation
│   │   └── errorHandler.js      # Global error handler
│   ├── models/
│   │   ├── User.js
│   │   ├── Hospital.js
│   │   ├── Category.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── hospitalRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── reviewRoutes.js
│   │   └── adminRoutes.js
│   ├── utils/
│   │   ├── AppError.js
│   │   └── catchAsync.js
│   └── app.js                   # Express app setup
├── server.js                    # Server entry point
├── package.json
├── .env.example
└── README.md
```

## Database Schema

### Main Tables
- **users** - User accounts with authentication
- **hospitals** - Hospital information and locations
- **categories** - Hospital categories (General, Emergency, etc.)
- **hospital_images** - Multiple images per hospital
- **reviews** - User reviews and ratings
- **admins** - Admin role management
- **user_activity_log** - User activity tracking

### Key Features
- Haversine formula for distance calculation
- Stored procedure for nearby hospital search
- Triggers for automatic rating updates
- Timestamps for created/updated tracking

## API Routes

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Hospitals
- `GET /api/hospitals` - List hospitals with filters
- `GET /api/hospitals/nearby` - Get nearby hospitals
- `GET /api/hospitals/:id` - Hospital details
- `POST /api/hospitals` - Create hospital (admin)
- `PUT /api/hospitals/:id` - Update hospital (admin)
- `DELETE /api/hospitals/:id` - Delete hospital (admin)

### Categories
- `GET /api/categories` - List categories

### Reviews
- `GET /api/reviews/hospital/:id` - Hospital reviews
- `POST /api/reviews` - Add review
- `GET /api/reviews/user/me` - User reviews

### Admin
- `GET /api/admin/users` - List users
- `PUT /api/admin/users/:id/deactivate` - Deactivate user
- `PUT /api/admin/users/:id/activate` - Activate user

## Authentication

### JWT Token
- Issued on login/register
- Expires after 7 days (configurable)
- Must be included in Authorization header: `Bearer <token>`

### Roles
- `user` - Regular user
- `admin` - Admin with full access

### Protected Routes
Routes that require authentication:
- All `/api/auth/*` (except login/register)
- `POST /api/reviews`
- `GET /api/reviews/user/me`
- All `/api/admin/*`

## Error Handling

All errors follow this format:
```json
{
  "success": false,
  "message": "Error description",
  "statusCode": 400
}
```

### Status Codes
- 200/201 - Success
- 400 - Bad request (validation)
- 401 - Unauthorized (invalid token)
- 403 - Forbidden (insufficient permissions)
- 404 - Not found
- 500 - Server error

## Validation

Input validation using express-validator:
- Email format
- Password strength (min 6 chars)
- Phone number format
- GPS coordinates range
- Rating range (1-5)

## Database Queries

### Find User
```sql
SELECT * FROM users WHERE email = ? AND is_active = TRUE;
```

### Get Hospitals Near Location
```sql
SELECT *, 
  (6371 * acos(
    cos(radians(?)) * cos(radians(latitude)) * 
    cos(radians(longitude) - radians(?)) + 
    sin(radians(?)) * sin(radians(latitude))
  )) AS distance_km
FROM hospitals
WHERE is_active = TRUE
HAVING distance_km <= ?
ORDER BY distance_km ASC;
```

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ Input validation and sanitization
- ✅ Rate limiting (100 req/15min)
- ✅ Error boundary middleware
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ Secure password requirements

## Deployment

### Environment Setup
1. Set `NODE_ENV=production`
2. Change JWT_SECRET to strong value
3. Use production database
4. Enable HTTPS
5. Set appropriate CORS origin

### Deploy on Railway
```bash
railway up
```

### Deploy on Heroku
```bash
git push heroku main
```

### Deploy on AWS
1. Create EC2 instance
2. Install Node.js and MySQL
3. Clone repository
4. Configure environment
5. Use PM2 for process management

## Monitoring

### Logs
- Server logs output to console
- Database errors logged
- Request logs via Morgan middleware

### Health Check
```bash
curl http://localhost:5000/api/health
```

## Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check credentials in .env
- Ensure database exists
- Check database user permissions

### Port Already in Use
```bash
lsof -ti:5000 | xargs kill -9
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors
- Check CORS configuration in app.js
- Verify frontend URL is whitelisted
- Check request headers

## Testing

### Test with cURL
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"password123","full_name":"Test User","phone":"+1234567890"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get hospitals
curl http://localhost:5000/api/hospitals
```

### Test with Postman
Import the provided Postman collection and run requests.

## Performance Tips

1. Use pagination for large datasets
2. Index frequently searched columns
3. Cache category data
4. Optimize image storage
5. Use connection pooling
6. Monitor slow queries

## Version History

### v1.0.0
- Initial release
- Core API functionality
- Database setup
- Authentication system
- Hospital management

## License

MIT - Feel free to use for personal or commercial projects
