import React, { useState } from 'react';
import { EditIcon, CheckIcon, PlayIcon, FileTextIcon, ChevronLeftIcon, PrinterIcon, ImageIcon, PaperclipIcon } from '../utils/icons';
import ImageGenerator from './ImageGenerator';

const LessonDetails = ({ lesson, onUpdateLesson, onStartTeaching, onGenerateResources, setTab }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showImageGen, setShowImageGen] = useState(false);
  
  // Edited values
  const [title, setTitle] = useState(lesson.title);
  const [objectives, setObjectives] = useState(lesson.objectives);
  const [materials, setMaterials] = useState(lesson.materials ? lesson.materials.join(', ') : '');
  const [warmup, setWarmup] = useState(lesson.warmup);
  const [instruction, setInstruction] = useState(lesson.instruction);
  const [practice, setPractice] = useState(lesson.practice);
  const [assessment, setAssessment] = useState(lesson.assessment);
  const [accommodations, setAccommodations] = useState(lesson.accommodations);

  const handleSave = () => {
    const updated = {
      ...lesson,
      title,
      objectives,
      materials: materials.split(',').map(m => m.trim()).filter(Boolean),
      warmup,
      instruction,
      practice,
      assessment,
      accommodations
    };
    onUpdateLesson(updated);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTitle(lesson.title);
    setObjectives(lesson.objectives);
    setMaterials(lesson.materials ? lesson.materials.join(', ') : '');
    setWarmup(lesson.warmup);
    setInstruction(lesson.instruction);
    setPractice(lesson.practice);
    setAssessment(lesson.assessment);
    setAccommodations(lesson.accommodations);
    setIsEditing(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <div className="lesson-details-view animate-fade-in print-container">
        {/* Top Navigation Row */}
        <div className="flex-between header-row no-print">
          <button className="btn btn-secondary btn-sm" onClick={() => setTab('dashboard')}>
            <ChevronLeftIcon size={16} />
            Back to Dashboard
          </button>
          
          <div className="detail-actions">
            {isEditing ? (
              <>
                <button className="btn btn-secondary btn-sm" onClick={handleCancel}>
                  Cancel
                </button>
                <button className="btn btn-primary btn-sm" onClick={handleSave}>
                  <CheckIcon size={16} />
                  Save Changes
                </button>
              </>
            ) : (
              <>
                <button className="btn btn-secondary btn-sm" onClick={() => setIsEditing(true)}>
                  <EditIcon size={16} />
                  Edit Plan
                </button>
                <button className="btn btn-secondary btn-sm" onClick={handlePrint}>
                  <PrinterIcon size={16} />
                  Export / Print
                </button>
                <button className="btn btn-outline-primary btn-sm" onClick={() => setShowImageGen(true)}>
                  <ImageIcon size={16} />
                  Generate Visual
                </button>
                <button className="btn btn-outline-primary btn-sm" onClick={() => onGenerateResources(lesson)}>
                  <FileTextIcon size={16} />
                  Generate Resources
                </button>
                <button className="btn btn-accent btn-sm" onClick={() => onStartTeaching(lesson)}>
                  <PlayIcon size={16} fill="white" />
                  Live Teach
                </button>
              </>
            )}
          </div>
        </div>

        {/* Main Lesson Card Display */}
        <div className="workbench-panel lesson-details-card">
          
          {/* Lesson Header Banner */}
          <div className="lesson-details-header">
            <div className="title-section">
              {isEditing ? (
                <input
                  type="text"
                  className="form-control edit-title-input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              ) : (
                <h1 className="lesson-title">{title}</h1>
              )}
              <div className="lesson-meta-badges">
                <span className="badge badge-subject">{lesson.subject}</span>
                {lesson.elaSubtopic && <span className="badge badge-subject">{lesson.elaSubtopic}</span>}
                <span className="badge badge-grade">{lesson.grade}</span>
                <span className="badge">{lesson.duration} Minutes</span>
                <span className="badge">{lesson.style}</span>
              </div>
            </div>
          </div>

          {/* Content Split Layout */}
          <div className="lesson-details-body-grid">
            
            {/* Main Plan Sections */}
            <div className="lesson-main-sections">
              
              {/* Learning Objectives */}
              <div className="detail-section-block">
                <h3 className="section-block-title">Learning Objectives (SWBAT)</h3>
                {isEditing ? (
                  <textarea
                    className="form-control"
                    rows="3"
                    value={objectives}
                    onChange={(e) => setObjectives(e.target.value)}
                  />
                ) : (
                  <p className="section-block-text">{objectives}</p>
                )}
              </div>

              {/* Warm Up (5m) */}
              <div className="detail-section-block">
                <h3 className="section-block-title">Warm-Up Activity (5 Mins)</h3>
                {isEditing ? (
                  <textarea
                    className="form-control"
                    rows="3"
                    value={warmup}
                    onChange={(e) => setWarmup(e.target.value)}
                  />
                ) : (
                  <p className="section-block-text formatted-multiline">{warmup}</p>
                )}
              </div>

              {/* Direct Instruction (15m) */}
              <div className="detail-section-block">
                <h3 className="section-block-title">Direct Instruction (15 Mins)</h3>
                {isEditing ? (
                  <textarea
                    className="form-control"
                    rows="5"
                    value={instruction}
                    onChange={(e) => setInstruction(e.target.value)}
                  />
                ) : (
                  <p className="section-block-text formatted-multiline">{instruction}</p>
                )}
              </div>

              {/* Practice / Collaboration (20m) */}
              <div className="detail-section-block">
                <h3 className="section-block-title">Guided & Independent Practice (20 Mins)</h3>
                {isEditing ? (
                  <textarea
                    className="form-control"
                    rows="4"
                    value={practice}
                    onChange={(e) => setPractice(e.target.value)}
                  />
                ) : (
                  <p className="section-block-text formatted-multiline">{practice}</p>
                )}
              </div>

              {/* Assessment (10m) */}
              <div className="detail-section-block">
                <h3 className="section-block-title">Formative Assessment (10 Mins)</h3>
                {isEditing ? (
                  <textarea
                    className="form-control"
                    rows="3"
                    value={assessment}
                    onChange={(e) => setAssessment(e.target.value)}
                  />
                ) : (
                  <p className="section-block-text formatted-multiline">{assessment}</p>
                )}
              </div>
            </div>

            {/* Sidebar Metadata (Materials & Accommodations) */}
            <div className="lesson-side-sections">
              
              {/* Attached Files (Context) */}
              {lesson.attachedFiles && lesson.attachedFiles.length > 0 && (
                <div className="detail-section-block side-block">
                  <h3 className="section-block-title">Attached Context</h3>
                  <ul className="side-block-list">
                    {lesson.attachedFiles.map((file, i) => (
                      <li key={i} className="attached-file-small">
                        <PaperclipIcon size={14} />
                        {file.name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Standards Alignment */}
              <div className="detail-section-block side-block">
                <h3 className="section-block-title">Curriculum Standards</h3>
                <ul className="side-block-list flex-wrap">
                  {lesson.standards && lesson.standards.map((std, i) => (
                    <li key={i} className="standard-tag">{std}</li>
                  ))}
                </ul>
              </div>

              {/* Materials Checklist */}
              <div className="detail-section-block side-block">
                <h3 className="section-block-title">Required Materials</h3>
                {isEditing ? (
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Comma separated materials..."
                    value={materials}
                    onChange={(e) => setMaterials(e.target.value)}
                  />
                ) : (
                  <ul className="side-block-list checked-list">
                    {lesson.materials && lesson.materials.map((mat, i) => (
                      <li key={i}>
                        <span className="check-box">✔</span>
                        {mat}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Accommodations / Accessibility */}
              <div className="detail-section-block side-block">
                <h3 className="section-block-title">Differentiation & Accommodations</h3>
                {isEditing ? (
                  <textarea
                    className="form-control"
                    rows="4"
                    value={accommodations}
                    onChange={(e) => setAccommodations(e.target.value)}
                  />
                ) : (
                  <p className="section-block-text formatted-multiline font-sm">{accommodations}</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      {showImageGen && (
        <ImageGenerator 
          lessonTitle={lesson.title} 
          onClose={() => setShowImageGen(false)} 
        />
      )}
    </>
  );
};

export default LessonDetails;
