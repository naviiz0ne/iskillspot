# iSkillspot LMS - Learning Management System

A complete full-stack Learning Management System built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **User Authentication**: Login and registration with JWT tokens
- **Role-Based Access Control**: Admin, Instructor, and Student roles
- **Course Management**: Full CRUD operations for courses
- **User Management**: Admin dashboard for user management
- **Enrollment System**: Students can enroll in courses
- **Dashboards**: Role-specific dashboards with statistics
- **Professional UI**: Modern, responsive design

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- React Icons

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/iskillspot
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

1. **Register a new account**: Choose between Student or Instructor role
2. **Login**: Use your credentials to access the dashboard
3. **Create Courses** (Instructor/Admin): Navigate to "Create Course" to add new courses
4. **Enroll in Courses** (Student): Browse courses and enroll in ones you're interested in
5. **Manage Users** (Admin): Access the Users page to manage all users

## Project Structure

```
iskillspot-lms/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── server.js        # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── context/     # React context (Auth)
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get single course
- `POST /api/courses` - Create course (Instructor/Admin)
- `PUT /api/courses/:id` - Update course (Instructor/Admin)
- `DELETE /api/courses/:id` - Delete course (Instructor/Admin)
- `POST /api/courses/:id/enroll` - Enroll in course

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get single user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin)
- `GET /api/users/stats/dashboard` - Get dashboard statistics

### Enrollments
- `GET /api/enrollments` - Get enrollments
- `GET /api/enrollments/:id` - Get single enrollment
- `PUT /api/enrollments/:id/progress` - Update progress
- `DELETE /api/enrollments/:id` - Unenroll from course

## License

MIT


