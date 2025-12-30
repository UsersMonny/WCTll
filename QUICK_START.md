# Quick Start Guide

## Step 1: Database Setup (MySQL Workbench)

1. Open MySQL Workbench
2. Connect to your local MySQL server
3. Copy your database schema SQL and run it to create the database and tables
4. Run the mock data SQL (`backend/mock-data-with-hash.sql`) to populate test data

## Step 2: Configure Backend

1. Open `backend/.env` file
2. Update your MySQL password (if you have one):
   ```
   DB_PASSWORD=your_mysql_password_here
   ```

## Step 3: Start Backend Server

```bash
cd backend
npm run dev
```

You should see:
```
✅ Database connected successfully
🚀 Server running on port 5000
```

## Step 4: Start Frontend Server

Open a new terminal:

```bash
cd ..
npm run dev
```

The frontend will start on http://localhost:3000

## Step 5: Test the Application

### Test Login:
- Email: `sokha.dev@email.com`
- Password: `password123`

### Test Employer Login:
- Email: `hr@chip-tech.com`
- Password: `password123`

### Test Admin Login:
- Email: `admin@ahhchip.com`
- Password: `password123`

## API Testing (Optional)

You can test the backend API directly:

### Health Check:
```bash
curl http://localhost:5000/health
```

### Login Test:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"sokha.dev@email.com","password":"password123"}'
```

### Get Jobs:
```bash
curl http://localhost:5000/api/jobs
```

## Troubleshooting

**Backend won't connect to database:**
- Check MySQL is running
- Verify credentials in `backend/.env`
- Make sure database `ahhchip_db` exists

**Frontend can't connect to backend:**
- Ensure backend is running on port 5000
- Check console for errors
- Verify `.env.local` has `NEXT_PUBLIC_API_URL=http://localhost:5000/api`

**Login fails:**
- Make sure you used the mock data SQL with hashed passwords
- Check backend console for error messages
- Verify the password hash in the database matches the bcrypt hash
