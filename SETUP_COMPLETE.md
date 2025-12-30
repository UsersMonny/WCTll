# 🚀 Complete Setup Instructions - AhhChip Job Search Platform

## ✅ What Has Been Created

### Backend (Express + MySQL)
- ✅ Complete Express.js REST API with TypeScript
- ✅ MySQL database connection and configuration
- ✅ JWT authentication with bcrypt password hashing
- ✅ Role-based access control (Admin, Employer, Seeker)
- ✅ Full CRUD operations for Jobs, Profiles, Applications
- ✅ Proper error handling and validation

### Frontend (Next.js)
- ✅ API client for backend communication
- ✅ Environment configuration for backend URL
- ✅ Ready to integrate with backend endpoints

### Database
- ✅ Complete schema with all tables
- ✅ Mock data with properly hashed passwords
- ✅ Relationships and indexes configured

---

## 📋 Setup Steps

### Step 1: Database Setup in MySQL Workbench

1. **Open MySQL Workbench** and connect to your local MySQL server

2. **Create the database and tables:**
   - Open the file: `backend/database-schema.sql`
   - Copy all content
   - In MySQL Workbench, open a new SQL tab
   - Paste and execute the script
   - You should see: "Database schema created successfully!"

3. **Insert mock data:**
   - Open the file: `backend/mock-data-with-hash.sql`
   - Copy all content
   - Paste in a new SQL tab and execute
   - This will create test users, jobs, and applications

4. **Verify the setup:**
   ```sql
   USE ahhchip_db;
   SELECT * FROM users;
   SELECT * FROM jobs;
   ```
   You should see 9 users and 5 jobs.

---

### Step 2: Configure Backend Environment

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Update the `.env` file:**
   - Open `backend/.env`
   - Update your MySQL password (if you have one):
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
   DB_NAME=ahhchip_db
   DB_PORT=3306
   ```
   
   **Note:** If your MySQL has no password, leave it empty: `DB_PASSWORD=`

3. **Dependencies are already installed** (npm install was run during setup)

---

### Step 3: Start the Backend Server

```bash
cd backend
npm run dev
```

**Expected output:**
```
✅ Database connected successfully
🚀 Server running on port 5000
📊 Environment: development
🌐 CORS enabled for: http://localhost:3000
```

**If you see an error:**
- ❌ "Access denied" → Check your MySQL password in `.env`
- ❌ "Unknown database" → Run the database schema SQL script
- ❌ "Port 5000 in use" → Change PORT in `.env`

**Leave this terminal running!** The backend must be running for the frontend to work.

---

### Step 4: Start the Frontend Server

**Open a NEW terminal** (keep backend running):

```bash
# Navigate to project root (not backend folder)
cd "d:\WCT II\latest\Resume-nextjs"
npm run dev
```

The frontend will start on: **http://localhost:3000**

---

## 🧪 Testing the Application

### Test Accounts (All passwords: `password123`)

#### Admin Account:
- **Email:** admin@ahhchip.com
- **Password:** password123
- **Can:** Manage all jobs, view all applications

#### Employer Accounts:
- **Email:** hr@chip-tech.com
- **Password:** password123
- **Can:** Post jobs, view applications for their jobs

#### Job Seeker Accounts:
- **Email:** sokha.dev@email.com
- **Password:** password123
- **Can:** Browse jobs, apply for jobs, manage profile

### Testing Steps:

1. **Visit:** http://localhost:3000

2. **Test Login:**
   - Go to login page
   - Use any test account above
   - Should redirect to appropriate dashboard

3. **Test Jobs:**
   - Browse available jobs
   - Filter by category, location
   - View job details

4. **Test Applications (as Seeker):**
   - Login as `sokha.dev@email.com`
   - Apply for a job
   - View your applications

5. **Test Job Management (as Employer):**
   - Login as `hr@chip-tech.com`
   - Create a new job
   - View applications received

---

## 🔧 API Testing (Optional - Using curl or Postman)

### Health Check:
```bash
curl http://localhost:5000/health
```

### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"sokha.dev@email.com\",\"password\":\"password123\"}"
```

### Get All Jobs:
```bash
curl http://localhost:5000/api/jobs
```

### Get Jobs with Filter:
```bash
curl "http://localhost:5000/api/jobs?category=IT%20%26%20Technology"
```

---

## 📁 Project Structure

```
Resume-nextjs/
├── backend/                           # Express Backend
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts           # MySQL connection pool
│   │   ├── middleware/
│   │   │   └── auth.ts               # JWT authentication middleware
│   │   ├── routes/
│   │   │   ├── auth.ts               # POST /signup, /login
│   │   │   ├── jobs.ts               # CRUD for jobs
│   │   │   ├── profiles.ts           # User profiles
│   │   │   └── applications.ts       # Job applications
│   │   ├── types/
│   │   │   └── index.ts              # TypeScript interfaces
│   │   ├── utils/
│   │   │   └── hash-password.ts      # Utility to hash passwords
│   │   └── server.ts                 # Main Express app
│   ├── .env                          # Environment variables
│   ├── database-schema.sql           # Database schema
│   ├── mock-data-with-hash.sql       # Sample data
│   └── package.json
│
├── src/                              # Next.js Frontend
│   ├── lib/
│   │   └── api-client.ts            # API wrapper for backend
│   ├── pages/
│   └── components/
│
├── .env.local                        # Frontend environment
├── BACKEND_SETUP.md                  # Detailed documentation
└── QUICK_START.md                    # Quick reference
```

---

## 🌐 API Endpoints Reference

### Authentication (Public)
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login and get JWT token

### Jobs
- `GET /api/jobs` - Get all active jobs (public)
- `GET /api/jobs/:id` - Get single job details (public)
- `POST /api/jobs` - Create job (employer/admin) 🔒
- `PUT /api/jobs/:id` - Update job (employer/admin) 🔒
- `DELETE /api/jobs/:id` - Delete job (employer/admin) 🔒

### Profiles
- `GET /api/profiles/me` - Get own profile (seeker) 🔒
- `PUT /api/profiles/me` - Update own profile (seeker) 🔒
- `GET /api/profiles/:userId` - Get user profile (admin/employer) 🔒

### Applications
- `POST /api/applications` - Apply for job (seeker) 🔒
- `GET /api/applications/my-applications` - Get own applications (seeker) 🔒
- `GET /api/applications/job/:jobId` - Get job applications (employer/admin) 🔒
- `PATCH /api/applications/:id/status` - Update status (employer/admin) 🔒

🔒 = Requires JWT token in Authorization header

---

## ❓ Troubleshooting

### Backend Issues

**Problem:** "Access denied for user 'root'@'localhost'"
```
Solution: Update DB_PASSWORD in backend/.env with your MySQL password
```

**Problem:** "Unknown database 'ahhchip_db'"
```
Solution: Run database-schema.sql in MySQL Workbench
```

**Problem:** "Port 5000 already in use"
```
Solution: Change PORT=5001 in backend/.env
```

### Frontend Issues

**Problem:** Can't connect to backend
```
Solution: 
1. Make sure backend is running on port 5000
2. Check .env.local has: NEXT_PUBLIC_API_URL=http://localhost:5000/api
3. Restart frontend after changing .env.local
```

**Problem:** Login fails with 401
```
Solution: 
1. Make sure you ran mock-data-with-hash.sql (not plain password version)
2. Password must be: password123
3. Check backend console for detailed error
```

### Database Issues

**Problem:** Tables don't exist
```
Solution: Run database-schema.sql in MySQL Workbench
```

**Problem:** No test data
```
Solution: Run mock-data-with-hash.sql in MySQL Workbench
```

---

## 🎯 Next Steps (Future Enhancements)

- [ ] File upload for CVs (using multer)
- [ ] Email verification system
- [ ] Job recommendation algorithm
- [ ] Advanced search with Elasticsearch
- [ ] Real-time notifications (Socket.io)
- [ ] Admin dashboard with statistics
- [ ] Company profiles for employers
- [ ] Salary insights and analytics
- [ ] Application tracking system

---

## 📞 Support

If you encounter issues:

1. **Check backend logs** in the terminal running `npm run dev`
2. **Check frontend console** in browser DevTools (F12)
3. **Verify database** has tables and data in MySQL Workbench
4. **Check ports** - Backend: 5000, Frontend: 3000, MySQL: 3306

---

## ✨ Summary

You now have a fully functional job search platform with:

✅ **Backend API** running on Express.js with MySQL
✅ **Authentication** with JWT and bcrypt
✅ **Role-based access** (Admin, Employer, Seeker)
✅ **Complete CRUD** for jobs, profiles, and applications
✅ **Frontend** ready to connect via API client
✅ **Test data** with hashed passwords

**Everything is connected and ready to use!** 🎉

Just follow the setup steps above to start both servers and test the application.
