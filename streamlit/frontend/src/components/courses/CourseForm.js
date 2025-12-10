import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import axios from 'axios';
import { FiSave, FiX } from 'react-icons/fi';
import './CourseForm.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const CourseForm = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    level: 'beginner',
    price: 0,
    thumbnail: '',
    status: 'draft',
    lessons: []
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      loadCourse();
    }
  }, [id]);

  const loadCourse = async () => {
    try {
      const res = await axios.get(`${API_URL}/courses/${id}`);
      const course = res.data;
      setFormData({
        title: course.title || '',
        description: course.description || '',
        category: course.category || '',
        level: course.level || 'beginner',
        price: course.price || 0,
        thumbnail: course.thumbnail || '',
        status: course.status || 'draft',
        lessons: course.lessons || []
      });
    } catch (error) {
      console.error('Error loading course:', error);
      setError('Error loading course');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLessonChange = (index, field, value) => {
    const lessons = [...formData.lessons];
    lessons[index] = {
      ...lessons[index],
      [field]: value,
      order: index
    };
    setFormData({ ...formData, lessons });
  };

  const addLesson = () => {
    setFormData({
      ...formData,
      lessons: [
        ...formData.lessons,
        { title: '', content: '', videoUrl: '', duration: 0, order: formData.lessons.length }
      ]
    });
  };

  const removeLesson = (index) => {
    const lessons = formData.lessons.filter((_, i) => i !== index);
    setFormData({ ...formData, lessons });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isEdit) {
        await axios.put(`${API_URL}/courses/${id}`, formData);
      } else {
        await axios.post(`${API_URL}/courses`, formData);
      }
      navigate('/courses');
    } catch (error) {
      setError(error.response?.data?.message || 'Error saving course');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="course-form-page">
      <div className="course-form-header">
        <h1>{isEdit ? 'Edit Course' : 'Create New Course'}</h1>
        <button className="btn btn-secondary" onClick={() => navigate('/courses')}>
          <FiX /> Cancel
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit} className="course-form">
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Course Title *</label>
            <input
              type="text"
              name="title"
              className="form-input"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Category *</label>
            <select
              name="category"
              className="form-select"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Web Development">Web Development</option>
              <option value="Data Science">Data Science</option>
              <option value="Mobile Development">Mobile Development</option>
              <option value="Design">Design</option>
              <option value="Business">Business</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Description *</label>
          <textarea
            name="description"
            className="form-textarea"
            value={formData.description}
            onChange={handleChange}
            required
            rows="5"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Level</label>
            <select
              name="level"
              className="form-select"
              value={formData.level}
              onChange={handleChange}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Price ($)</label>
            <input
              type="number"
              name="price"
              className="form-input"
              value={formData.price}
              onChange={handleChange}
              min="0"
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              name="status"
              className="form-select"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Thumbnail URL</label>
          <input
            type="url"
            name="thumbnail"
            className="form-input"
            value={formData.thumbnail}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="lessons-section">
          <div className="lessons-header">
            <h2>Lessons</h2>
            <button type="button" className="btn btn-secondary" onClick={addLesson}>
              Add Lesson
            </button>
          </div>

          {formData.lessons.map((lesson, index) => (
            <div key={index} className="lesson-form-item">
              <div className="lesson-form-header">
                <h3>Lesson {index + 1}</h3>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removeLesson(index)}
                >
                  Remove
                </button>
              </div>

              <div className="form-group">
                <label className="form-label">Lesson Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={lesson.title || ''}
                  onChange={(e) => handleLessonChange(index, 'title', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Lesson Content</label>
                <textarea
                  className="form-textarea"
                  value={lesson.content || ''}
                  onChange={(e) => handleLessonChange(index, 'content', e.target.value)}
                  rows="4"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Video URL</label>
                  <input
                    type="url"
                    className="form-input"
                    value={lesson.videoUrl || ''}
                    onChange={(e) => handleLessonChange(index, 'videoUrl', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Duration (minutes)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={lesson.duration || 0}
                    onChange={(e) => handleLessonChange(index, 'duration', parseInt(e.target.value))}
                    min="0"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            <FiSave /> {loading ? 'Saving...' : isEdit ? 'Update Course' : 'Create Course'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CourseForm;


