import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import axios from 'axios';
import { FiBook, FiUsers, FiTrendingUp, FiArrowRight } from 'react-icons/fi';
import './Dashboard.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentCourses, setRecentCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsRes, coursesRes] = await Promise.all([
        axios.get(`${API_URL}/users/stats/dashboard`),
        axios.get(`${API_URL}/courses?status=published&limit=6`)
      ]);

      setStats(statsRes.data);
      setRecentCourses(coursesRes.data.slice(0, 6));
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  const renderAdminDashboard = () => (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome back, {user.name}!</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#667eea' }}>
            <FiUsers />
          </div>
          <div className="stat-content">
            <h3>{stats?.totalUsers || 0}</h3>
            <p>Total Users</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#10b981' }}>
            <FiBook />
          </div>
          <div className="stat-content">
            <h3>{stats?.totalCourses || 0}</h3>
            <p>Total Courses</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#f59e0b' }}>
            <FiUsers />
          </div>
          <div className="stat-content">
            <h3>{stats?.totalInstructors || 0}</h3>
            <p>Instructors</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#ef4444' }}>
            <FiUsers />
          </div>
          <div className="stat-content">
            <h3>{stats?.totalStudents || 0}</h3>
            <p>Students</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Courses</h2>
          <button className="btn btn-primary" onClick={() => navigate('/courses')}>
            View All <FiArrowRight />
          </button>
        </div>
        <div className="courses-grid">
          {recentCourses.map(course => (
            <div key={course._id} className="course-card" onClick={() => navigate(`/courses/${course._id}`)}>
              <div className="course-thumbnail">
                {course.thumbnail ? (
                  <img src={course.thumbnail} alt={course.title} />
                ) : (
                  <div className="course-placeholder">
                    <FiBook />
                  </div>
                )}
              </div>
              <div className="course-info">
                <h3>{course.title}</h3>
                <p className="course-instructor">By {course.instructor?.name || 'Unknown'}</p>
                <p className="course-category">{course.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderInstructorDashboard = () => (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Instructor Dashboard</h1>
        <p>Welcome back, {user.name}!</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#667eea' }}>
            <FiBook />
          </div>
          <div className="stat-content">
            <h3>{stats?.myCourses || 0}</h3>
            <p>My Courses</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#10b981' }}>
            <FiUsers />
          </div>
          <div className="stat-content">
            <h3>{stats?.totalEnrollments || 0}</h3>
            <p>Total Enrollments</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">My Courses</h2>
          <button className="btn btn-primary" onClick={() => navigate('/courses/new')}>
            Create Course <FiArrowRight />
          </button>
        </div>
        <div className="courses-grid">
          {recentCourses.map(course => (
            <div key={course._id} className="course-card" onClick={() => navigate(`/courses/${course._id}`)}>
              <div className="course-thumbnail">
                {course.thumbnail ? (
                  <img src={course.thumbnail} alt={course.title} />
                ) : (
                  <div className="course-placeholder">
                    <FiBook />
                  </div>
                )}
              </div>
              <div className="course-info">
                <h3>{course.title}</h3>
                <p className="course-category">{course.category}</p>
                <p className="course-status">Status: {course.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStudentDashboard = () => (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
        <p>Welcome back, {user.name}!</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#667eea' }}>
            <FiBook />
          </div>
          <div className="stat-content">
            <h3>{stats?.enrolledCourses || 0}</h3>
            <p>Enrolled Courses</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Available Courses</h2>
          <button className="btn btn-primary" onClick={() => navigate('/courses')}>
            Browse All <FiArrowRight />
          </button>
        </div>
        <div className="courses-grid">
          {recentCourses.map(course => (
            <div key={course._id} className="course-card" onClick={() => navigate(`/courses/${course._id}`)}>
              <div className="course-thumbnail">
                {course.thumbnail ? (
                  <img src={course.thumbnail} alt={course.title} />
                ) : (
                  <div className="course-placeholder">
                    <FiBook />
                  </div>
                )}
              </div>
              <div className="course-info">
                <h3>{course.title}</h3>
                <p className="course-instructor">By {course.instructor?.name || 'Unknown'}</p>
                <p className="course-category">{course.category}</p>
                <p className="course-level">{course.level}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (user.role === 'admin') return renderAdminDashboard();
  if (user.role === 'instructor') return renderInstructorDashboard();
  return renderStudentDashboard();
};

export default Dashboard;


