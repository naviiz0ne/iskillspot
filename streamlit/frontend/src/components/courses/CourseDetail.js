import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import axios from 'axios';
import { FiBook, FiUser, FiDollarSign, FiPlay, FiCheck } from 'react-icons/fi';
import './CourseDetail.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const CourseDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolled, setEnrolled] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCourse();
  }, [id]);

  const loadCourse = async () => {
    try {
      const res = await axios.get(`${API_URL}/courses/${id}`);
      setCourse(res.data);
      
      // Check if user is enrolled
      if (user && res.data.enrolledStudents) {
        setEnrolled(res.data.enrolledStudents.some(s => s._id === user.id));
      }
    } catch (error) {
      console.error('Error loading course:', error);
      setError('Course not found');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    try {
      await axios.post(`${API_URL}/courses/${id}/enroll`);
      setEnrolled(true);
      alert('Successfully enrolled in course!');
    } catch (error) {
      setError(error.response?.data?.message || 'Error enrolling in course');
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="error-state">
        <h2>{error || 'Course not found'}</h2>
        <button className="btn btn-primary" onClick={() => navigate('/courses')}>
          Back to Courses
        </button>
      </div>
    );
  }

  const isInstructor = course.instructor._id === user?.id || user?.role === 'admin';

  return (
    <div className="course-detail">
      <div className="course-hero">
        <div className="course-hero-content">
          <div className="course-main">
            {course.thumbnail && (
              <div className="course-thumbnail-large">
                <img src={course.thumbnail} alt={course.title} />
              </div>
            )}
            <h1>{course.title}</h1>
            <p className="course-description-full">{course.description}</p>
            
            <div className="course-meta-info">
              <span className="meta-item">
                <FiUser /> {course.instructor.name}
              </span>
              <span className="meta-item">
                <FiBook /> {course.category}
              </span>
              <span className="meta-item">
                Level: {course.level}
              </span>
              {course.price > 0 && (
                <span className="meta-item">
                  <FiDollarSign /> ${course.price}
                </span>
              )}
            </div>

            {course.lessons && course.lessons.length > 0 && (
              <div className="course-lessons">
                <h2>Course Lessons ({course.lessons.length})</h2>
                <div className="lessons-list">
                  {course.lessons.map((lesson, index) => (
                    <div key={index} className="lesson-item">
                      <div className="lesson-number">{index + 1}</div>
                      <div className="lesson-content">
                        <h4>{lesson.title}</h4>
                        <p>{lesson.content.substring(0, 150)}...</p>
                        {lesson.duration > 0 && (
                          <span className="lesson-duration">{lesson.duration} min</span>
                        )}
                      </div>
                      {enrolled && (
                        <div className="lesson-status">
                          <FiCheck />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="course-sidebar">
            <div className="course-card-sidebar">
              <div className="course-price">
                {course.price > 0 ? `$${course.price}` : 'Free'}
              </div>
              
              {user && (
                <>
                  {user.role === 'student' && !enrolled && (
                    <button className="btn btn-primary btn-block" onClick={handleEnroll}>
                      Enroll Now
                    </button>
                  )}
                  
                  {enrolled && (
                    <div className="enrolled-badge">
                      <FiCheck /> Enrolled
                    </div>
                  )}

                  {isInstructor && (
                    <button
                      className="btn btn-secondary btn-block"
                      onClick={() => navigate(`/courses/edit/${course._id}`)}
                    >
                      Edit Course
                    </button>
                  )}
                </>
              )}

              <div className="course-stats">
                <div className="stat-item">
                  <strong>{course.enrolledStudents?.length || 0}</strong>
                  <span>Students</span>
                </div>
                <div className="stat-item">
                  <strong>{course.lessons?.length || 0}</strong>
                  <span>Lessons</span>
                </div>
                {course.rating > 0 && (
                  <div className="stat-item">
                    <strong>{course.rating.toFixed(1)}</strong>
                    <span>Rating</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;


