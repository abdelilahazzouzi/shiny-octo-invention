import React, { useState, useEffect, useRef } from 'react';
import { generateLessonPlan } from '../utils/generator';
import { SparklesIcon, ChevronLeftIcon, ChevronRightIcon, ClockIcon, PaperclipIcon, XIcon } from '../utils/icons';

const LessonWizard = ({ onSaveLesson, setTab, onSelectLesson }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStage, setLoadingStage] = useState('');

  // Form State
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('English Language Arts');
  const [elaSubtopic, setElaSubtopic] = useState('Literature Analysis');
  const [grade, setGrade] = useState('High School (9-12)');
  const [duration, setDuration] = useState(60);
  const [style, setStyle] = useState('Inquiry-Based');
  const [customNotes, setCustomNotes] = useState('');
  
  // File Upload State
  const [attachedFiles, setAttachedFiles] = useState([]);
  const fileInputRef = useRef(null);

  const loadingStages = [
    { percent: 15, text: 'Mapping curriculum standards...' },
    { percent: 30, text: 'Analyzing attached contextual files...' },
    { percent: 50, text: 'Designing classroom warm-up & active instruction...' },
    { percent: 70, text: 'Formulating guided and independent practice phases...' },
    { percent: 85, text: 'Drafting exit tickets and quiz questions...' },
    { percent: 95, text: 'Finalizing visual slide decks & learning handouts...' }
  ];

  // Loading animation simulation
  useEffect(() => {
    let timer;
    if (loading) {
      timer = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            handleCompleteGeneration();
            return 100;
          }
          
          const currentStage = loadingStages.find(s => prev >= s.percent - 10 && prev < s.percent);
          if (currentStage) {
            setLoadingStage(currentStage.text);
          }
          
          return prev + 1.5;
        });
      }, 60);
    }
    return () => clearInterval(timer);
  }, [loading]);

  const handleStartGeneration = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Please enter a lesson title or topic before continuing.');
      return;
    }
    setLoading(true);
    setLoadingProgress(0);
    setLoadingStage('Initialising AI planner...');
  };

  const handleCompleteGeneration = () => {
    const generated = generateLessonPlan({
      title,
      subject,
      elaSubtopic: subject === 'English Language Arts' ? elaSubtopic : null,
      grade,
      duration,
      style,
      customNotes,
      attachedFiles
    });
    
    const savedList = onSaveLesson(generated);
    const newestLesson = savedList.find(l => l.title === generated.title && !l.id.startsWith('seed-'));
    
    setLoading(false);
    if (newestLesson) {
      onSelectLesson(newestLesson);
    } else {
      setTab('dashboard');
    }
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const newFiles = files.map(f => ({
        name: f.name,
        size: (f.size / 1024).toFixed(1) + ' KB',
        type: f.type
      }));
      setAttachedFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (indexToRemove) => {
    setAttachedFiles(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const stylesList = [
    { id: 'Inquiry-Based', name: 'Inquiry-Based', desc: 'Promotes critical thinking via puzzles, questions, and self-discovery.' },
    { id: 'Direct Instruction', name: 'Direct Instruction', desc: 'Highly structured, teacher-led lecture followed by practice.' },
    { id: 'Project-Based', name: 'Project-Based', desc: 'Centered around planning a small artifact or solving a practical prompt.' },
    { id: 'Gamified / Interactive', name: 'Gamified / Interactive', desc: 'Incorporates XP points, guild quests, and mini solo dungeons.' },
    { id: 'Discussion-Based / Collaborative', name: 'Discussion-Based', desc: 'Arranged in Socratic seminars to critique primary resources.' },
  ];

  if (loading) {
    return (
      <div className="wizard-loading-view workbench-panel animate-fade-in">
        <div className="loader-orbit">
          <div className="orbit-center">
            <SparklesIcon size={40} className="glow-sparkle" />
          </div>
          <div className="orbit-ring ring-1"></div>
          <div className="orbit-ring ring-2"></div>
        </div>
        <h2 className="loading-title">Drafting Your Lesson Plan</h2>
        <p className="loading-subtitle">{loadingStage}</p>
        
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${loadingProgress}%` }}></div>
          <span className="progress-percent">{Math.round(loadingProgress)}%</span>
        </div>
      </div>
    );
  }

  return (
    <div className="wizard-view animate-fade-in">
      <div className="wizard-header">
        <h1 className="title-gradient page-title">AI Lesson Planner</h1>
        <p className="subtitle">Build a complete, standards-aligned lesson plan in under a minute.</p>
        
        {/* Step Indicators */}
        <div className="step-indicators">
          <div className={`step-dot ${step >= 1 ? 'active' : ''} ${step === 1 ? 'current' : ''}`}>
            <span className="step-num">1</span>
            <span className="step-label">Core Details</span>
          </div>
          <div className="step-line"></div>
          <div className={`step-dot ${step >= 2 ? 'active' : ''} ${step === 2 ? 'current' : ''}`}>
            <span className="step-num">2</span>
            <span className="step-label">Context Import</span>
          </div>
          <div className="step-line"></div>
          <div className={`step-dot ${step >= 3 ? 'active' : ''} ${step === 3 ? 'current' : ''}`}>
            <span className="step-num">3</span>
            <span className="step-label">Teaching Style</span>
          </div>
          <div className="step-line"></div>
          <div className={`step-dot ${step >= 4 ? 'active' : ''} ${step === 4 ? 'current' : ''}`}>
            <span className="step-num">4</span>
            <span className="step-label">Objectives</span>
          </div>
        </div>
      </div>

      <div className="workbench-panel wizard-body">
        <form onSubmit={handleStartGeneration}>
          
          {/* Step 1: Core Details */}
          {step === 1 && (
            <div className="step-content animate-fade-in">
              <h2 className="step-title">What are we planning today?</h2>
              
              <div className="form-group">
                <label className="form-label">Lesson Title or Topic</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Macbeth Act 1, Persuasive Writing, Exploring the Cell..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Subject Category</label>
                  <select
                    className="form-control"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  >
                    <option value="English Language Arts">English Language Arts</option>
                    <option value="Science">Science</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="History & Social Studies">History & Social Studies</option>
                    <option value="Arts & Music">Arts & Music</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Target Grade Level</label>
                  <select
                    className="form-control"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                  >
                    <option value="Elementary School (K-5)">Elementary School</option>
                    <option value="Middle School (6-8)">Middle School</option>
                    <option value="High School (9-12)">High School</option>
                  </select>
                </div>
              </div>

              {subject === 'English Language Arts' && (
                <div className="form-group animate-fade-in">
                  <label className="form-label">ELA Sub-Topic Focus</label>
                  <select
                    className="form-control"
                    value={elaSubtopic}
                    onChange={(e) => setElaSubtopic(e.target.value)}
                  >
                    <option value="Literature Analysis">Literature & Reading Comprehension</option>
                    <option value="Grammar & Syntax">Grammar & Syntax</option>
                    <option value="Creative Writing">Creative Writing</option>
                    <option value="ESL / EFL">ESL / EFL</option>
                  </select>
                </div>
              )}

              <div className="form-group slider-group">
                <div className="flex-between">
                  <label className="form-label">Lesson Duration (Minutes)</label>
                  <span className="slider-value">
                    <ClockIcon size={14} />
                    {duration} minutes
                  </span>
                </div>
                <input
                  type="range"
                  className="duration-slider"
                  min="15"
                  max="120"
                  step="5"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                />
                <div className="slider-marks">
                  <span>15m</span>
                  <span>45m</span>
                  <span>60m</span>
                  <span>90m</span>
                  <span>120m</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Context Import */}
          {step === 2 && (
            <div className="step-content animate-fade-in">
              <h2 className="step-title">Provide Additional Context (Optional)</h2>
              <p className="step-desc">Upload existing lesson plans, PDFs, rubrics, or reading passages. The AI will tailor the lesson around these materials.</p>
              
              <div 
                className="file-drop-zone"
                onClick={() => fileInputRef.current.click()}
              >
                <input 
                  type="file" 
                  multiple 
                  ref={fileInputRef} 
                  style={{ display: 'none' }} 
                  onChange={handleFileUpload}
                  accept=".pdf,.doc,.docx,.txt,.png,.jpg"
                />
                <PaperclipIcon size={32} className="drop-icon" />
                <h3>Click or drag files here to upload</h3>
                <p>Supports PDF, DOCX, TXT, and Images</p>
              </div>

              {attachedFiles.length > 0 && (
                <div className="attached-files-list">
                  <h4 className="attached-title">Attached Context:</h4>
                  {attachedFiles.map((file, idx) => (
                    <div key={idx} className="attached-file-item workbench-panel">
                      <div className="file-info">
                        <PaperclipIcon size={16} />
                        <span className="file-name">{file.name}</span>
                        <span className="file-size">({file.size})</span>
                      </div>
                      <button type="button" className="icon-btn-small" onClick={() => removeFile(idx)}>
                        <XIcon size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Pedagogical Style */}
          {step === 3 && (
            <div className="step-content animate-fade-in">
              <h2 className="step-title">Select your classroom teaching style</h2>
              <p className="step-desc">This shapes the format of the generated activities and warm-ups.</p>
              
              <div className="style-cards-grid">
                {stylesList.map((s) => (
                  <div
                    key={s.id}
                    className={`style-card workbench-panel ${style === s.id ? 'selected' : ''}`}
                    onClick={() => setStyle(s.id)}
                  >
                    <div className="style-card-checkbox"></div>
                    <h3 className="style-card-name">{s.name}</h3>
                    <p className="style-card-desc">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Objectives & Custom Guidance */}
          {step === 4 && (
            <div className="step-content animate-fade-in">
              <h2 className="step-title">Refine lesson focus and learning objectives</h2>
              
              <div className="form-group">
                <label className="form-label">Custom Objectives, Standards or Accommodations</label>
                <textarea
                  className="form-control text-area-large"
                  rows="6"
                  placeholder="e.g. Focus specifically on analyzing the protagonist's motives. Add accommodation guidelines for visual learners. Address Common Core standard RL.9-10.3."
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                />
              </div>

              <div className="standards-checkboxes">
                <label className="checkbox-item workbench-panel">
                  <input type="checkbox" defaultChecked />
                  <span className="checkbox-label">Align with National Curriculum Standards</span>
                </label>
                <label className="checkbox-item workbench-panel">
                  <input type="checkbox" defaultChecked />
                  <span className="checkbox-label">Generate Differentiation Guides (ELL / SEN)</span>
                </label>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="wizard-actions flex-between">
            {step > 1 ? (
              <button type="button" className="btn btn-secondary" onClick={prevStep}>
                <ChevronLeftIcon size={18} />
                Back
              </button>
            ) : (
              <button type="button" className="btn btn-secondary" onClick={() => setTab('dashboard')}>
                Cancel
              </button>
            )}

            {step < 4 ? (
              <button type="button" className="btn btn-primary" onClick={nextStep}>
                Next Step
                <ChevronRightIcon size={18} />
              </button>
            ) : (
              <button type="submit" className="btn btn-accent btn-glow">
                <SparklesIcon size={18} />
                Generate Lesson Plan
              </button>
            )}
          </div>

        </form>
      </div>
    </div>
  );
};

export default LessonWizard;
