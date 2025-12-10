# iSkillspot LMS - Setup Instructions

## Quick Start

### Prerequisites
1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** - Install locally or use MongoDB Atlas (cloud)

### Step 1: Install Backend Dependencies

Open a terminal in the project root and run:

```bash
cd backend
npm install
```

### Step 2: Configure Backend Environment

Create a `.env` file in the `backend` folder with:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/iskillspot
JWT_SECRET=iskillspot_jwt_secret_key_2024_change_in_production
NODE_ENV=development
```

**Note**: If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

### Step 3: Install Frontend Dependencies

In a new terminal:

```bash
cd frontend
npm install
```

### Step 4: Start MongoDB

Make sure MongoDB is running:

- **Local MongoDB**: Start MongoDB service on your system
- **MongoDB Atlas**: No action needed, just use your connection string

### Step 5: Start the Application

#### Option A: Use the Batch Scripts (Windows)

Double-click `start-dev.bat` to start both servers automatically.

#### Option B: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Step 6: Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## First Time Setup

1. Open http://localhost:3000
2. Click "Register" to create your first account
3. Choose a role:
   - **Student**: Can enroll in courses
   - **Instructor**: Can create and manage courses
   - **Admin**: Full access (register with role "admin" or modify database)

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod` (if local)
- Check your `MONGODB_URI` in `.env`
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Backend (5000): Change `PORT` in `backend/.env`
- Frontend (3000): React will prompt to use a different port

### npm Command Not Found
- Install Node.js from https://nodejs.org/
- Restart your terminal after installation

### Module Not Found Errors
- Delete `node_modules` folders
- Run `npm install` again in both `backend` and `frontend` directories

## Production Deployment

For production:
1. Change `JWT_SECRET` to a strong, random string
2. Set `NODE_ENV=production`
3. Build frontend: `cd frontend && npm run build`
4. Use a process manager like PM2 for the backend
5. Configure proper CORS settings
6. Use environment variables for all sensitive data


