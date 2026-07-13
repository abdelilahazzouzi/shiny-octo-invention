import React, { useState } from 'react';
import { PlusIcon, XIcon, BookOpenIcon, ClockIcon } from '../utils/icons';

const ScheduleCalendar = ({ lessons, schedule, onUpdateSchedule, onSelectLesson }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const periods = [
    { id: 1, name: 'Period 1', time: '8:30 AM - 9:30 AM' },
    { id: 2, name: 'Period 2', time: '9:45 AM - 10:45 AM' },
    { id: 3, name: 'Period 3', time: '11:00 AM - 12:00 PM' },
    { id: 4, name: 'Period 4', time: '1:00 PM - 2:00 PM' },
    { id: 5, name: 'Period 5', time: '2:15 PM - 3:15 PM' },
  ];

  // Helper to get slot key
  const getSlotKey = (dayIndex, periodId) => `${dayIndex}-${periodId}`;

  const handleCellClick = (dayIndex, periodId) => {
    setSelectedSlot({ dayIndex, periodId });
    setModalOpen(true);
  };

  const handleSelectLesson = (lessonId) => {
    if (!selectedSlot) return;
    const { dayIndex, periodId } = selectedSlot;
    const slotKey = getSlotKey(dayIndex, periodId);
    
    const updated = { ...schedule };
    if (lessonId === 'clear') {
      delete updated[slotKey];
    } else {
      updated[slotKey] = lessonId;
    }
    
    onUpdateSchedule(updated);
    setModalOpen(false);
    setSelectedSlot(null);
  };

  const getLessonForSlot = (dayIndex, periodId) => {
    const slotKey = getSlotKey(dayIndex, periodId);
    const lessonId = schedule[slotKey];
    return lessons.find((l) => l.id === lessonId);
  };

  return (
    <div className="calendar-view animate-fade-in">
      <div className="header-row">
        <h1 className="title-gradient page-title">Weekly Lesson Planner</h1>
        <p className="subtitle">Assign your lesson plans to a weekly timetable.</p>
      </div>

      {/* Grid Container */}
      <div className="workbench-panel calendar-grid-card">
        <div className="calendar-table-responsive">
          <table className="calendar-table">
            <thead>
              <tr>
                <th className="time-col-header">Periods</th>
                {days.map((day) => (
                  <th key={day} className="day-col-header">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {periods.map((period) => (
                <tr key={period.id}>
                  {/* Period Time Column */}
                  <td className="period-time-cell">
                    <span className="p-num">{period.name}</span>
                    <span className="p-time">
                      <ClockIcon size={12} />
                      {period.time}
                    </span>
                  </td>
                  
                  {/* Days Columns */}
                  {days.map((day, dayIdx) => {
                    const lesson = getLessonForSlot(dayIdx, period.id);
                    return (
                      <td 
                        key={dayIdx} 
                        className={`calendar-slot-cell ${lesson ? 'has-lesson' : ''}`}
                        onClick={() => handleCellClick(dayIdx, period.id)}
                      >
                        {lesson ? (
                          <div className={`scheduled-item-badge subject-${lesson.subject.replace(/ & /g, '-').replace(/ /g, '-').toLowerCase()}`}>
                            <span className="scheduled-subject-tag">{lesson.subject}</span>
                            <h4 className="scheduled-title">{lesson.title}</h4>
                            <span className="scheduled-dur">{lesson.duration} mins</span>
                          </div>
                        ) : (
                          <div className="empty-slot-placeholder">
                            <PlusIcon size={16} />
                            <span>Schedule</span>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Schedule Selection Modal */}
      {modalOpen && selectedSlot && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal-content workbench-panel animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header flex-between">
              <h3>
                Schedule Lesson - {days[selectedSlot.dayIndex]} (Period {selectedSlot.periodId})
              </h3>
              <button className="btn-icon" onClick={() => setModalOpen(false)}>
                <XIcon size={20} />
              </button>
            </div>
            
            <div className="modal-body">
              <p className="modal-instructions">Select a lesson to assign to this time slot:</p>
              
              <div className="modal-lessons-list">
                {lessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    className="modal-lesson-row workbench-panel"
                    onClick={() => handleSelectLesson(lesson.id)}
                  >
                    <div className="row-left">
                      <BookOpenIcon size={18} />
                      <div className="row-info">
                        <h4>{lesson.title}</h4>
                        <span>{lesson.subject} | {lesson.grade}</span>
                      </div>
                    </div>
                    <span className="row-duration">{lesson.duration}m</span>
                  </button>
                ))}

                {lessons.length === 0 && (
                  <div className="empty-modal-state">
                    <p>No lesson plans created yet.</p>
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer flex-between">
              {getLessonForSlot(selectedSlot.dayIndex, selectedSlot.periodId) && (
                <button 
                  className="btn btn-secondary clear-slot-btn" 
                  onClick={() => handleSelectLesson('clear')}
                >
                  Clear Time Slot
                </button>
              )}
              
              <button 
                className="btn btn-secondary" 
                onClick={() => setModalOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleCalendar;
