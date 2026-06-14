# Hospital Locator System - Complete Setup Guide

A production-ready hospital location system with Google Maps integration, user authentication, and admin dashboard.

## 📋 Features

✅ User registration and JWT authentication  
✅ Google Maps integration with real-time markers  
✅ Hospital search with filters (name, category, emergency)  
✅ Nearby hospitals using Haversine formula  
✅ Hospital details with images and reviews  
✅ User reviews and ratings system  
✅ Admin dashboard with CRUD operations  
✅ Responsive design (Mobile, Tablet, Desktop)  
✅ Dark/Light mode toggle  
✅ Real-time location detection  
✅ Route directions integration  
✅ Error handling and validation  

## 🛠️ Technology Stack

### Backend
- **Node.js** + **Express.js** - Server framework
- **MySQL** - Database
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Express Validator** - Input validation

### Frontend
- **React 18** - UI library
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Google Maps API** - Maps integration
- **React Hot Toast** - Notifications

## 📦 Prerequisites

- Node.js v14 or higher
- MySQL Server (XAMPP recommended for Windows)
- Google Maps API Key
- Git

## 🚀 Installation & Setup

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/hospital-locator-system.git
cd hospital-locator-system
```

### 2. Database Setup

#### Windows (XAMPP)
1. Open XAMPP Control Panel
2. Start Apache and MySQL
3. Open http://localhost/phpmyadmin
4. Create new database or import `database/hospital_locator_system.sql`

#### Linux/Mac
```bash
mysql -u root -p < database/hospital_locator_system.sql
```

### 3. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

**Configure `.env` file:**
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hospital_locator_system
JWT_SECRET=your-super-secret-key-change-this
GOOGLE_MAPS_API_KEY=your-api-key
```

**Start backend:**
```bash
npm run dev
# or
npm start
```

Backend will run on http://localhost:5000

### 4. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

**Configure `.env` file:**
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

**Start frontend:**
```bash
npm start
```

Frontend will run on http://localhost:3000

## 🔑 Getting Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable these APIs:
   - Maps JavaScript API
   - Places API
   - Directions API
   - Distance Matrix API
4. Create an API key
5. Add to `.env` file

## 📝 Default Admin Account

```
Email: admin@hospital.com
Password: Admin@123
```

Change these credentials after first login!

## 📚 Project Structure

```
hospital-locator-system/
├── backend/
│   ├── src/
│   │   ├── config/       # Database configuration
│   │   ├── controllers/  # Route handlers
│   │   ├── middleware/   # Auth, validation, error handling
│   │   ├── models/       # Data models
│   │   ├── routes/       # API routes
│   │   ├── utils/        # Helper functions
│   │   └── app.js        # Express app
│   ├── server.js         # Server entry point
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React context
│   │   ├── services/     # API services
│   │   ├── styles/       # Global styles
│   │   ├── App.js        # Root component
│   │   └── index.js      # React DOM render
│   ├── public/
│   ├── package.json
│   └── .env.example
├── database/
│   └── hospital_locator_system.sql
└── postman/
    └── Hospital_Locator_API.postman_collection.json
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Hospitals
- `GET /api/hospitals` - Get all hospitals
- `GET /api/hospitals/nearby` - Get nearby hospitals
- `GET /api/hospitals/:id` - Get hospital details
- `POST /api/hospitals` - Create hospital (admin)
- `PUT /api/hospitals/:id` - Update hospital (admin)
- `DELETE /api/hospitals/:id` - Delete hospital (admin)

### Categories
- `GET /api/categories` - Get all categories

### Reviews
- `GET /api/reviews/hospital/:hospitalId` - Get hospital reviews
- `POST /api/reviews` - Add review
- `GET /api/reviews/user/me` - Get user reviews

### Admin
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:userId/deactivate` - Deactivate user
- `PUT /api/admin/users/:userId/activate` - Activate user

Full API documentation available in `backend/api-documentation.md`

## 🧪 Testing with Postman

1. Import `postman/Hospital_Locator_API.postman_collection.json`
2. Set `base_url` variable to `http://localhost:5000/api`
3. Use the provided requests to test endpoints

## 🌐 Deployment

### Deploy Backend (Railway/Heroku)

```bash
# Railway
railway up

# Or Heroku
git push heroku main
```

Set environment variables in deployment platform.

### Deploy Frontend (Vercel/Netlify)

**Vercel:**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm run build
# Deploy the 'build' folder to Netlify
```

## 📋 Usage Examples

### Register New User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "newuser",
    "email": "newuser@example.com",
    "password": "password123",
    "full_name": "New User",
    "phone": "+1234567890"
  }'
```

### Search Hospitals
```bash
curl http://localhost:5000/api/hospitals?search=general&category=1&page=1&limit=20
```

### Get Nearby Hospitals
```bash
curl "http://localhost:5000/api/hospitals/nearby?lat=40.7128&lng=-74.0060&radius=10"
```

### Add Review
```bash
curl -X POST http://localhost:5000/api/reviews \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "hospital_id": 1,
    "rating": 5,
    "comment": "Excellent service!"
  }'
```

## 🐛 Troubleshooting

### Database Connection Error
- Ensure MySQL is running
- Check database credentials in `.env`
- Verify database and tables exist

### Google Maps Not Loading
- Verify API key is correct
- Check API is enabled in Google Cloud Console
- Ensure API key has no IP restrictions

### CORS Errors
- Check backend CORS configuration
- Verify frontend URL in `app.js`
- Clear browser cache

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

## 📄 License

MIT License - feel free to use for personal or commercial projects

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📞 Support

For issues or questions:
- Create an issue on GitHub
- Email: support@hospitallocator.com
- Visit: https://hospitallocator.com

## 🔄 Version History

### v1.0.0 (2024-01-20)
- Initial release
- Core features implemented
- Database schema created
- API endpoints functional
- React frontend complete
- Admin dashboard added

---

**Happy coding! 🚀**
