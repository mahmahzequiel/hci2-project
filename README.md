# PetFinder - Laravel React Application

A full-stack pet adoption application built with Laravel (backend API) and React (frontend) with TypeScript.

## Features

- **User Authentication**: Login, Registration, Forgot Password
- **Modern UI**: Beautiful, responsive design with Tailwind CSS
- **API Integration**: RESTful API with Laravel Sanctum authentication
- **TypeScript**: Type-safe development experience
- **CORS Support**: Properly configured for frontend-backend communication

## Project Structure

```
HCI/
├── laravel-backend/          # Laravel API backend
│   ├── app/
│   │   ├── Http/Controllers/
│   │   │   └── AuthController.php
│   │   └── Models/
│   │       └── User.php
│   ├── routes/
│   │   └── api.php
│   └── config/
│       └── cors.php
└── petfinder-frontend/       # React frontend
    ├── src/
    │   ├── components/
    │   │   ├── ui/           # Reusable UI components
    │   │   ├── LoginPage.tsx
    │   │   ├── SignupPage.tsx
    │   │   ├── ForgotPasswordPage.tsx
    │   │   └── Dashboard.tsx
    │   ├── services/
    │   │   └── api.ts        # API service layer
    │   └── App.tsx
    └── tailwind.config.js
```

## Prerequisites

- PHP 8.2+
- Composer
- Node.js 16+
- npm or yarn
- MySQL/SQLite

## Setup Instructions

### Backend (Laravel)

1. **Navigate to the Laravel backend directory:**
   ```bash
   cd laravel-backend
   ```

2. **Install dependencies:**
   ```bash
   composer install
   ```

3. **Configure environment:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Configure database in `.env`:**
   ```env
   DB_CONNECTION=sqlite
   DB_DATABASE=database/database.sqlite
   ```

5. **Run migrations:**
   ```bash
   php artisan migrate
   ```

6. **Start the Laravel server:**
   ```bash
   php artisan serve
   ```
   The API will be available at `http://localhost:8000`

### Frontend (React)

1. **Navigate to the React frontend directory:**
   ```bash
   cd petfinder-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login
- `POST /api/logout` - User logout (requires authentication)
- `GET /api/user` - Get current user (requires authentication)
- `POST /api/forgot-password` - Send password reset link
- `POST /api/reset-password` - Reset password with token

### Example API Usage

**Register a new user:**
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

## Frontend Features

### Pages
- **Login Page** (`/login`) - User authentication
- **Signup Page** (`/signup`) - User registration
- **Forgot Password Page** (`/forgot-password`) - Password reset
- **Dashboard** (`/dashboard`) - Main application interface (requires authentication)

### UI Components
- **Button** - Customizable button component
- **Card** - Card container with header, content, and description
- **Input** - Form input field
- **Label** - Form label
- **Checkbox** - Checkbox input

## Technologies Used

### Backend
- **Laravel 11** - PHP framework
- **Laravel Sanctum** - API authentication
- **SQLite** - Database (can be changed to MySQL/PostgreSQL)

### Frontend
- **React 18** - JavaScript library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Icon library

## Development

### Running Both Servers

1. **Terminal 1 - Laravel Backend:**
   ```bash
   cd laravel-backend
   php artisan serve
   ```

2. **Terminal 2 - React Frontend:**
   ```bash
   cd petfinder-frontend
   npm start
   ```

### Testing the Application

1. Open `http://localhost:3000` in your browser
2. You'll be redirected to the login page
3. Click "Sign up here" to create a new account
4. After registration/login, you'll be redirected to the dashboard

## Customization

### Styling
- Modify `tailwind.config.js` to customize the design system
- Update component styles in the respective `.tsx` files
- Colors and spacing can be adjusted using Tailwind classes

### API Integration
- Add new API endpoints in `laravel-backend/routes/api.php`
- Create controllers in `laravel-backend/app/Http/Controllers/`
- Update the API service in `petfinder-frontend/src/services/api.ts`

## Troubleshooting

### Common Issues

1. **CORS Errors:**
   - Ensure Laravel backend is running on port 8000
   - Check CORS configuration in `laravel-backend/config/cors.php`

2. **Database Issues:**
   - Make sure SQLite file exists: `laravel-backend/database/database.sqlite`
   - Run migrations: `php artisan migrate`

3. **Frontend Build Issues:**
   - Clear node modules: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility

## License

This project is for educational purposes. Feel free to use and modify as needed.
