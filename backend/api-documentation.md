# Hospital Locator System - API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://your-domain.com/api
```

## Authentication
Most endpoints require JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Endpoints

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "full_name": "John Doe",
  "phone": "+1234567890"
}

Response 201:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "full_name": "John Doe",
    "phone": "+1234567890"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response 200:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "full_name": "John Doe",
    "phone": "+1234567890",
    "user_type": "user",
    "profile_image": null
  }
}
```

#### Get Current User Profile
```http
GET /api/auth/me
Authorization: Bearer <token>

Response 200:
{
  "success": true,
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "full_name": "John Doe",
    "phone": "+1234567890",
    "profile_image": null,
    "user_type": "user",
    "is_active": true,
    "created_at": "2024-01-15T10:30:00Z",
    "last_login": "2024-01-20T15:45:00Z"
  }
}
```

#### Update User Profile
```http
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "full_name": "John Doe Updated",
  "phone": "+1234567891",
  "profile_image": "https://example.com/profile.jpg"
}

Response 200:
{
  "success": true,
  "user": { ... }
}
```

### Hospital Endpoints

#### Get All Hospitals
```http
GET /api/hospitals?page=1&limit=20&category=1&search=general&emergency=true

Query Parameters:
- page: Page number (default: 1)
- limit: Results per page (default: 20)
- category: Category ID (optional)
- search: Search term (optional)
- emergency: Filter by emergency services (true/false, optional)

Response 200:
{
  "success": true,
  "hospitals": [
    {
      "id": 1,
      "name": "City General Hospital",
      "description": "Full-service hospital",
      "address": "123 Healthcare Ave, Downtown",
      "latitude": 40.7128,
      "longitude": -74.0060,
      "phone": "+1234567890",
      "category_id": 1,
      "emergency_available": true,
      "rating": 4.5,
      "total_reviews": 128,
      "image_url": "https://...",
      "primary_image": "https://...",
      "category_name": "General Hospital"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

#### Get Nearby Hospitals
```http
GET /api/hospitals/nearby?lat=40.7128&lng=-74.0060&radius=10

Query Parameters:
- lat: User latitude (required)
- lng: User longitude (required)
- radius: Search radius in km (default: 10)

Response 200:
{
  "success": true,
  "hospitals": [ ... ],
  "center": { "lat": 40.7128, "lng": -74.0060 },
  "radius": 10
}
```

#### Get Hospital by ID
```http
GET /api/hospitals/1

Response 200:
{
  "success": true,
  "hospital": {
    "id": 1,
    "name": "City General Hospital",
    "description": "Leading healthcare provider",
    "address": "123 Healthcare Ave, Downtown",
    "latitude": 40.7128,
    "longitude": -74.0060,
    "phone": "+1234567890",
    "email": "info@cityhospital.com",
    "website": "https://cityhospital.com",
    "category_id": 1,
    "emergency_available": true,
    "emergency_phone": "911",
    "opening_time": "08:00:00",
    "closing_time": "20:00:00",
    "is_24_hours": false,
    "rating": 4.5,
    "total_reviews": 128,
    "image_url": "https://...",
    "category_name": "General Hospital"
  },
  "images": [
    {
      "id": 1,
      "hospital_id": 1,
      "image_url": "https://...",
      "is_primary": true
    }
  ],
  "reviews": [
    {
      "id": 1,
      "user_id": 1,
      "hospital_id": 1,
      "rating": 5,
      "comment": "Excellent care!",
      "created_at": "2024-01-20T10:00:00Z",
      "username": "johndoe",
      "full_name": "John Doe",
      "profile_image": null
    }
  ]
}
```

#### Create Hospital (Admin Only)
```http
POST /api/hospitals
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "New Hospital",
  "description": "Hospital description",
  "address": "123 Main St",
  "latitude": 40.7128,
  "longitude": -74.0060,
  "phone": "+1234567890",
  "email": "hospital@example.com",
  "category_id": 1,
  "emergency_available": true,
  "emergency_phone": "+1234567891",
  "opening_time": "08:00:00",
  "closing_time": "20:00:00",
  "is_24_hours": false,
  "image_url": "https://..."
}

Response 201:
{
  "success": true,
  "message": "Hospital created successfully",
  "hospitalId": 7
}
```

#### Update Hospital (Admin Only)
```http
PUT /api/hospitals/1
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "Updated Hospital Name",
  "phone": "+1234567890"
}

Response 200:
{
  "success": true,
  "message": "Hospital updated successfully"
}
```

#### Delete Hospital (Admin Only)
```http
DELETE /api/hospitals/1
Authorization: Bearer <admin_token>

Response 200:
{
  "success": true,
  "message": "Hospital deleted successfully"
}
```

### Category Endpoints

#### Get All Categories
```http
GET /api/categories

Response 200:
{
  "success": true,
  "categories": [
    {
      "id": 1,
      "name": "General Hospital",
      "description": "Full-service medical facilities",
      "icon_class": "🏥",
      "is_active": true,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

#### Get Category by ID
```http
GET /api/categories/1

Response 200:
{
  "success": true,
  "category": { ... }
}
```

### Review Endpoints

#### Get Hospital Reviews
```http
GET /api/reviews/hospital/1?limit=10

Response 200:
{
  "success": true,
  "reviews": [ ... ]
}
```

#### Add Review
```http
POST /api/reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "hospital_id": 1,
  "rating": 5,
  "comment": "Excellent service!"
}

Response 201:
{
  "success": true,
  "message": "Review added successfully",
  "reviewId": 42
}
```

#### Get User Reviews
```http
GET /api/reviews/user/me
Authorization: Bearer <token>

Response 200:
{
  "success": true,
  "reviews": [ ... ]
}
```

### Admin Endpoints

#### Get All Users
```http
GET /api/admin/users?page=1&limit=50
Authorization: Bearer <admin_token>

Response 200:
{
  "success": true,
  "users": [
    {
      "id": 1,
      "username": "johndoe",
      "email": "john@example.com",
      "full_name": "John Doe",
      "phone": "+1234567890",
      "user_type": "user",
      "is_active": true,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

#### Deactivate User
```http
PUT /api/admin/users/2/deactivate
Authorization: Bearer <admin_token>

Response 200:
{
  "success": true,
  "message": "User deactivated successfully"
}
```

#### Activate User
```http
PUT /api/admin/users/2/activate
Authorization: Bearer <admin_token>

Response 200:
{
  "success": true,
  "message": "User activated successfully"
}
```

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error message",
  "statusCode": 400
}
```

### Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized (Invalid/Missing token)
- `403`: Forbidden (Insufficient permissions)
- `404`: Not Found
- `500`: Server Error

## Rate Limiting
- General endpoints: 100 requests per 15 minutes per IP
- Auth endpoints: 5 requests per 15 minutes per IP

## Pagination
Most list endpoints support pagination:
- `page`: Page number (default: 1)
- `limit`: Results per page (default: 20)

Response includes:
```json
{
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

## Testing with Postman
1. Import the provided Postman collection
2. Set `base_url` variable to `http://localhost:5000/api`
3. After login, the token is automatically saved to `auth_token` variable
4. All authenticated endpoints will use this token
