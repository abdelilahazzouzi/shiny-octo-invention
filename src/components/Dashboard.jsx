import React, { useState } from 'react';
import { PlusIcon, ClockIcon, BookOpenIcon, PlayIcon, TrashIcon, SparklesIcon, CalendarIcon } from '../utils/icons';

const Dashboard = ({ lessons, onDeleteLesson, onSelectLesson, onStartTeaching, setTab }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [gradeFilter, setGradeFilter] = useState('All');

  // Stats calculators
  const totalLessons = lessons.length;
  const totalMinutes = lessons.reduce((acc, curr) => acc + (curr.duration || 0), 0);
  const totalHours = Math.round((totalMinutes / 60) * 10) / 10;
  
  const subjectDistribution = lessons.reduce((acc, curr) => {
    acc[curr.subject] = (acc[curr.subject] || 0) + 1;
    return acc;
  }, {});

  const favoriteSubject = Object.keys(subjectDistribution).reduce((a, b) => 
    subjectDistribution[a] > subjectDistribution[b] ? a : b
  , 'None');

  // Filtering lessons
  const filteredLessons = lessons.filter((lesson) => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          lesson.objectives.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = subjectFilter === 'All' || lesson.subject === subjectFilter;
    const matchesGrade = gradeFilter === 'All' || lesson.grade === gradeFilter;
    
    return matchesSearch && matchesSubject && matchesGrade;
  });

  return (
    <div className="dashboard-view animate-fade-in">
      <div className="flex-between header-row">
        <div>
          <h1 className="title-gradient page-title">Teacher Command Centre</h1>
          <p className="subtitle">Plan, manage, and deliver your lessons — all in one place.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setTab('wizard')}>
          <PlusIcon size={18} />
          Create New Lesson
        </button>
      </div>

      {/* Statistics Row */}
      <div className="stats-grid">
        <div className="workbench-panel stat-card">
          <div className="stat-icon-wrapper p-blue">
            <BookOpenIcon size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Total Lessons</span>
            <h3 className="stat-value">{totalLessons}</h3>
          </div>
        </div>

        <div className="workbench-panel stat-card">
          <div className="stat-icon-wrapper p-green">
            <ClockIcon size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Total Hours Planned</span>
            <h3 className="stat-value">{totalHours} hrs</h3>
          </div>
        </div>

        <div className="workbench-panel stat-card">
          <div className="stat-icon-wrapper p-purple">
            <SparklesIcon size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Favorite Subject</span>
            <h3 className="stat-value">{favoriteSubject === 'None' ? 'N/A' : favoriteSubject}</h3>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="workbench-panel filter-bar">
        <div className="search-box">
          <input
            type="text"
            className="form-control"
            placeholder="Search lessons by title, objectives..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-selects">
          <div className="filter-select-group">
            <select
              className="form-control filter-select"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
            >
              <option value="All">All Subjects</option>
              <option value="Science">Science</option>
              <option value="Mathematics">Mathematics</option>
              <option value="English Language Arts">English Language Arts</option>
              <option value="History & Social Studies">History &amp; Social Studies</option>
              <option value="Arts & Music">Arts &amp; Music</option>
            </select>
          </div>
          <div className="filter-select-group">
            <select
              className="form-control filter-select"
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
            >
              <option value="All">All Grades</option>
              <option value="Elementary School (K-5)">Elementary School</option>
              <option value="Middle School (6-8)">Middle School</option>
              <option value="High School (9-12)">High School</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lesson List */}
      <div className="lessons-section">
        <h2 className="section-title">Saved Lesson Plans</h2>

        {filteredLessons.length === 0 ? (
          <div className="workbench-panel empty-state">
            <SparklesIcon size={48} className="empty-state-icon" />
            <h3>No lesson plans found</h3>
            <p>Get started by generating your first AI-aligned lesson plan in seconds!</p>
            <button className="btn btn-primary" onClick={() => setTab('wizard')}>
              Launch AI Planner Wizard
            </button>
          </div>
        ) : (
          <div className="lessons-grid">
            {filteredLessons.map((lesson) => (
              <div key={lesson.id} className="workbench-panel lesson-card animate-fade-in">
                <div className="lesson-card-header">
                  <div>
                    <span className={`badge badge-subject`}>{lesson.subject}</span>
                    <span className="badge badge-grade">{lesson.grade.split(' ')[0]}</span>
                  </div>
                  <span className="lesson-duration">
                    <ClockIcon size={14} />
                    {lesson.duration}m
                  </span>
                </div>
                
                <h3 className="lesson-card-title">{lesson.title}</h3>
                <p className="lesson-card-desc">{lesson.objectives}</p>
                
                <div className="lesson-card-footer">
                  <div className="lesson-actions-left">
                    <button 
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => onSelectLesson(lesson)}
                    >
                      Open Planner
                    </button>
                    <button 
                      className="btn btn-accent btn-sm btn-icon-text"
                      onClick={() => onStartTeaching(lesson)}
                    >
                      <PlayIcon size={14} />
                      Live Teach
                    </button>
                  </div>
                  
                  <button 
                    className="btn-icon delete-btn"
                    onClick={() => onDeleteLesson(lesson.id)}
                    title="Delete Lesson"
                  >
                    <TrashIcon size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
