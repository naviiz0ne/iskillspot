# Quick Start Guide - iSkillspot LMS

## 🚀 To Run the Application:

### Method 1: Using Batch Scripts (Easiest - Windows)

1. **Make sure MongoDB is running** (or use MongoDB Atlas)
2. **Double-click `start-dev.bat`** - This will start both backend and frontend automatically

### Method 2: Manual Start

**Step 1: Start Backend**
```bash
cd backend
npm install  # (if not already done)
npm run dev
```

**Step 2: Start Frontend** (in a new terminal)
```bash
cd frontend
npm install  # (if not already done)
npm start
```

### Method 3: Individual Scripts

- Double-click `start-backend.bat` for backend only
- Double-click `start-frontend.bat` for frontend only

## 📍 Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🔑 First Steps

1. Open http://localhost:3000
2. Click "Register" to create an account
3. Choose your role (Student, Instructor, or Admin)
4. Start using the LMS!

## ⚠️ Important Notes

- **MongoDB must be running** before starting the backend
- If MongoDB is not installed locally, use MongoDB Atlas (free cloud option)
- Update `backend/.env` with your MongoDB connection string if needed

## 🐛 Troubleshooting

**"npm is not recognized"**
- Install Node.js from https://nodejs.org/
- Restart your terminal/command prompt after installation

**"Cannot connect to MongoDB"**
- Ensure MongoDB service is running
- Check `backend/.env` file has correct `MONGODB_URI`
- For MongoDB Atlas: Whitelist your IP address

**Port already in use**
- Backend: Change `PORT` in `backend/.env`
- Frontend: React will automatically use next available port


