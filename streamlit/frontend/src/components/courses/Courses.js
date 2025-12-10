import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import axios from 'axios';
import { FiBook, FiPlus, FiSearch, FiEdit, FiTrash2 } from 'react-icons/fi';
import './Courses.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Courses = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState({ category: '', level: '', status: '' });

  useEffect(() => {
    loadCourses();
  }, [filter]);

  const loadCourses = async () => {
    try {
      const params = new URLSearchParams();
      if (filter.category) params.append('category', filter.category);
      if (filter.level) params.append('level', filter.level);
      if (filter.status) params.append('status', filter.status);
      if (user.role === 'instructor') params.append('instructor', user.id);

      const res = await axios.get(`${API_URL}/courses?${params.toString()}`);
      setCourses(res.data);
    } catch (error) {
      console.error('Error loading courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (courseId) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;

    try {
      await axios.delete(`${API_URL}/courses/${courseId}`);
      setCourses(courses.filter(c => c._id !== courseId));
    } catch (error) {
      alert('Error deleting course');
    }
  };

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="courses-page">
      <div className="courses-header">
        <h1>{user.role === 'instructor' ? 'My Courses' : 'All Courses'}</h1>
        {(user.role === 'instructor' || user.role === 'admin') && (
          <button className="btn btn-primary" onClick={() => navigate('/courses/new')}>
            <FiPlus /> Create Course
          </button>
        )}
      </div>

      <div className="courses-filters">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="form-select filter-select"
          value={filter.category}
          onChange={(e) => setFilter({ ...filter, category: e.target.value })}
        >
          <option value="">All Categories</option>
          <option value="Web Development">Web Development</option>
          <option value="Data Science">Data Science</option>
          <option value="Mobile Development">Mobile Development</option>
          <option value="Design">Design</option>
          <option value="Business">Business</option>
          <option value="Other">Other</option>
        </select>

        <select
          className="form-select filter-select"
          value={filter.level}
          onChange={(e) => setFilter({ ...filter, level: e.target.value })}
        >
          <option value="">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>

        {user.role === 'instructor' && (
          <select
            className="form-select filter-select"
            value={filter.status}
            onChange={(e) => setFilter({ ...filter, status: e.target.value })}
          >
            <option value="">All Status</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        )}
      </div>

      <div className="courses-grid">
        {filteredCourses.length === 0 ? (
          <div className="empty-state">
            <FiBook size={64} />
            <h3>No courses found</h3>
            <p>Try adjusting your filters or create a new course.</p>
          </div>
        ) : (
          filteredCourses.map(course => (
            <div key={course._id} className="course-card">
              <div className="course-thumbnail" onClick={() => navigate(`/courses/${course._id}`)}>
                {course.thumbnail ? (
                  <img src={course.thumbnail} alt={course.title} />
                ) : (
                  <div className="course-placeholder">
                    <FiBook />
                  </div>
                )}
              </div>
              <div className="course-info">
                <h3 onClick={() => navigate(`/courses/${course._id}`)}>{course.title}</h3>
                <p className="course-description">{course.description.substring(0, 100)}...</p>
                <div className="course-meta">
                  <span className="course-category">{course.category}</span>
                  <span className="course-level">{course.level}</span>
                  {user.role === 'instructor' && (
                    <span className={`course-status status-${course.status}`}>
                      {course.status}
                    </span>
                  )}
                </div>
                <div className="course-footer">
                  <p className="course-instructor">By {course.instructor?.name || 'Unknown'}</p>
                  {(user.role === 'instructor' || user.role === 'admin') && (
                    <div className="course-actions">
                      <button
                        className="btn-icon"
                        onClick={() => navigate(`/courses/edit/${course._id}`)}
                        title="Edit"
                      >
                        <FiEdit />
                      </button>
                      <button
                        className="btn-icon btn-danger"
                        onClick={() => handleDelete(course._id)}
                        title="Delete"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Courses;


