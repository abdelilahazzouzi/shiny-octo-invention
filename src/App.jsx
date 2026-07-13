import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LessonWizard from './components/LessonWizard';
import LessonDetails from './components/LessonDetails';
import ResourceGenerator from './components/ResourceGenerator';
import LivePresenter from './components/LivePresenter';
import ScheduleCalendar from './components/ScheduleCalendar';
import { getSavedLessons, saveLesson, deleteLesson, getSchedule, saveSchedule } from './utils/storage';
import { BookOpenIcon } from './utils/icons';

function App() {
  const [tab, setTab] = useState('dashboard');
  const [lessons, setLessons] = useState([]);
  const [schedule, setSchedule] = useState({});
  const [selectedLesson, setSelectedLesson] = useState(null);
  
  // Mobile Sidebar Toggle
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load initial data
  useEffect(() => {
    setLessons(getSavedLessons());
    setSchedule(getSchedule());
  }, []);

  const handleSaveLesson = (lesson) => {
    const updatedLessons = saveLesson(lesson);
    setLessons(updatedLessons);
    return updatedLessons;
  };

  const handleUpdateLesson = (updatedLesson) => {
    const updatedLessons = saveLesson(updatedLesson);
    setLessons(updatedLessons);
    setSelectedLesson(updatedLesson);
  };

  const handleDeleteLesson = (id) => {
    if (window.confirm('Are you sure you want to delete this lesson? This will also remove it from the calendar.')) {
      const updated = deleteLesson(id);
      setLessons(updated);
      setSchedule(getSchedule()); // Update schedule state from storage too
      if (selectedLesson && selectedLesson.id === id) {
        setSelectedLesson(null);
        setTab('dashboard');
      }
    }
  };

  const handleUpdateSchedule = (newSchedule) => {
    saveSchedule(newSchedule);
    setSchedule(newSchedule);
  };

  const handleSelectLesson = (lesson) => {
    setSelectedLesson(lesson);
    setTab('details');
  };

  const handleStartTeaching = (lesson) => {
    setSelectedLesson(lesson);
    setTab('presenter');
  };

  const handleGenerateResources = (lesson) => {
    setSelectedLesson(lesson);
    setTab('resources');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // If in active presenter mode, render full screen overlay to cover everything
  if (tab === 'presenter' && selectedLesson) {
    return (
      <LivePresenter 
        lesson={selectedLesson} 
        setTab={(prevTab) => setTab(prevTab)} 
      />
    );
  }

  return (
    <div className="app-container">
      {/* Mobile Header Bar */}
      <header className="mobile-header no-print">
        <button className="mobile-menu-btn" onClick={toggleSidebar}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <div className="mobile-logo flex-between">
          <BookOpenIcon size={20} />
          <span>CurriculumCraft AI</span>
        </div>
      </header>

      {/* Navigation Sidebar */}
      <Sidebar 
        currentTab={tab} 
        setTab={setTab} 
        isOpen={sidebarOpen} 
        toggleSidebar={toggleSidebar} 
      />

      {/* Main Workspace Frame */}
      <main className="main-content">
        {tab === 'dashboard' && (
          <Dashboard 
            lessons={lessons} 
            onDeleteLesson={handleDeleteLesson} 
            onSelectLesson={handleSelectLesson} 
            onStartTeaching={handleStartTeaching}
            setTab={setTab} 
          />
        )}

        {tab === 'wizard' && (
          <LessonWizard 
            onSaveLesson={handleSaveLesson} 
            setTab={setTab} 
            onSelectLesson={handleSelectLesson} 
          />
        )}

        {tab === 'details' && selectedLesson && (
          <LessonDetails 
            lesson={selectedLesson} 
            onUpdateLesson={handleUpdateLesson} 
            onStartTeaching={handleStartTeaching} 
            onGenerateResources={handleGenerateResources} 
            setTab={setTab} 
          />
        )}

        {tab === 'resources' && selectedLesson && (
          <ResourceGenerator 
            lesson={selectedLesson} 
            setTab={setTab} 
          />
        )}

        {tab === 'calendar' && (
          <ScheduleCalendar 
            lessons={lessons} 
            schedule={schedule} 
            onUpdateSchedule={handleUpdateSchedule} 
            onSelectLesson={handleSelectLesson} 
          />
        )}
      </main>
    </div>
  );
}

export default App;
