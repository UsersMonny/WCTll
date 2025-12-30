# AhhChip Job Search Platform - Backend & Frontend Setup

## Overview
This project consists of:
- **Frontend**: Next.js application (React/TypeScript)
- **Backend**: Express.js API (Node.js/TypeScript)
- **Database**: MySQL

## Prerequisites
- Node.js v18+ installed
- MySQL Workbench installed
- MySQL Server running

## Setup Instructions

### 1. Database Setup

1. Open MySQL Workbench
2. Create a new connection to your MySQL server
3. Execute the database schema script:
   ```sql
   -- Copy and paste the content from your schema file
   CREATE DATABASE IF NOT EXISTS ahhchip_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   USE ahhchip_db;
   -- ... (rest of schema)
   ```

4. Execute the mock data script to populate test data:
   ```sql
   -- Copy and paste your mock data script
   ```

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Open `backend/.env` file
   - Update the database credentials:
     ```
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password
     DB_NAME=ahhchip_db
     DB_PORT=3306
     ```

4. Start the backend server:
   ```bash
   npm run dev
   ```
   
   The backend will run on: http://localhost:5000

### 3. Frontend Setup

1. Navigate to the Resume-nextjs directory (or stay in root):
   ```bash
   cd ..
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. The frontend is already configured to connect to the backend via `.env.local`

4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   
   The frontend will run on: http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Jobs
- `GET /api/jobs` - Get all jobs (with filters)
- `GET /api/jobs/:id` - Get single job
- `POST /api/jobs` - Create job (employer/admin)
- `PUT /api/jobs/:id` - Update job (employer/admin)
- `DELETE /api/jobs/:id` - Delete job (employer/admin)

### Profiles
- `GET /api/profiles/me` - Get current user profile
- `PUT /api/profiles/me` - Update current user profile
- `GET /api/profiles/:userId` - Get user profile (admin/employer)

### Applications
- `POST /api/applications` - Apply for a job (seeker)
- `GET /api/applications/my-applications` - Get user's applications
- `GET /api/applications/job/:jobId` - Get applications for a job (employer/admin)
- `PATCH /api/applications/:id/status` - Update application status (employer/admin)

## Test Accounts

Use these credentials to test the application:

**Admin:**
- Email: admin@ahhchip.com
- Password: password123

**Employer:**
- Email: hr@chip-tech.com
- Password: password123

**Job Seeker:**
- Email: sokha.dev@email.com
- Password: password123

## Project Structure

```
Resume-nextjs/
├── backend/                    # Express backend
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts    # MySQL connection
│   │   ├── middleware/
│   │   │   └── auth.ts        # JWT authentication
│   │   ├── routes/
│   │   │   ├── auth.ts        # Auth routes
│   │   │   ├── jobs.ts        # Jobs routes
│   │   │   ├── profiles.ts    # Profile routes
│   │   │   └── applications.ts # Application routes
│   │   ├── types/
│   │   │   └── index.ts       # TypeScript types
│   │   └── server.ts          # Express app
│   ├── .env                   # Environment variables
│   └── package.json
│
├── src/                       # Next.js frontend
│   ├── components/
│   ├── lib/
│   │   └── api-client.ts     # API client for backend calls
│   ├── pages/
│   └── styles/
│
├── .env.local                 # Frontend environment variables
└── package.json
```

## Troubleshooting

### Backend won't start
- Check MySQL is running
- Verify database credentials in `backend/.env`
- Ensure port 5000 is not in use

### Frontend can't connect to backend
- Make sure backend is running on port 5000
- Check `.env.local` has correct API URL
- Check browser console for CORS errors

### Database connection errors
- Verify MySQL server is running
- Check username and password in `.env`
- Ensure database `ahhchip_db` exists

## Development

### Backend
- Development: `npm run dev` (with hot reload)
- Build: `npm run build`
- Production: `npm start`

### Frontend  
- Development: `npm run dev`
- Build: `npm run build`
- Production: `npm start`

## Notes

- The backend uses JWT for authentication
- Passwords are hashed using bcrypt
- CORS is enabled for http://localhost:3000
- All API routes (except login/signup) require authentication
- Role-based access control is implemented

## Next Steps

1. Update mock passwords in database with bcrypt hashed versions
2. Implement file upload for CVs
3. Add email verification
4. Implement job recommendations
5. Add user activity tracking
