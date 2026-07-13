import React, { useState } from 'react';
import { generateWorksheet, generateQuiz, generateSlides } from '../utils/generator';
import { PrinterIcon, CopyIcon, ChevronLeftIcon, CheckIcon } from '../utils/icons';

const ResourceGenerator = ({ lesson, setTab }) => {
  const [activeTab, setActiveTab] = useState('worksheet');
  const [copied, setCopied] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  // Generate data once
  const worksheet = generateWorksheet(lesson);
  const quiz = generateQuiz(lesson);
  const slides = generateSlides(lesson);

  const handleCopyText = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Plain text representations for clipboard copying
  const getWorksheetText = () => {
    return `${worksheet.title}\nSubject: ${worksheet.subject} | Grade: ${worksheet.grade}\n\nInstructions: ${worksheet.instructions}\n\n${worksheet.section1Name}\n${worksheet.section1Content}\n\n${worksheet.section2Name}\n${worksheet.section2Content}`;
  };

  const getQuizText = () => {
    return `${quiz.title}\n\n` + quiz.questions.map((q, i) => {
      return `Q${i + 1}: ${q.question}\n` + q.options.map((o, idx) => `   [ ] ${String.fromCharCode(65 + idx)}) ${o}`).join('\n') + `\nCorrect Answer: ${q.answer}\n`;
    }).join('\n');
  };

  return (
    <div className="resources-view animate-fade-in print-container">
      {/* Top Header Controls */}
      <div className="flex-between header-row no-print">
        <button className="btn btn-secondary btn-sm" onClick={() => setTab('details')}>
          <ChevronLeftIcon size={16} />
          Back to Plan
        </button>

        <div className="resource-header-actions">
          <button 
            className="btn btn-secondary btn-sm"
            onClick={() => handleCopyText(activeTab === 'worksheet' ? getWorksheetText() : getQuizText())}
            disabled={activeTab === 'slides'}
          >
            {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
            {copied ? 'Copied!' : 'Copy Text'}
          </button>
          <button className="btn btn-primary btn-sm" onClick={handlePrint}>
            <PrinterIcon size={16} />
            Print Resource
          </button>
        </div>
      </div>

      <div className="resources-title-banner no-print">
        <h1 className="title-gradient page-title">Resource Generator</h1>
        <p className="subtitle">Printable worksheets, quizzes, and slide outlines generated from your lesson plan.</p>
      </div>

      {/* Tab Navigation buttons */}
      <div className="resource-tabs no-print">
        <button 
          className={`resource-tab ${activeTab === 'worksheet' ? 'active' : ''}`}
          onClick={() => setActiveTab('worksheet')}
        >
          Student Handout Worksheet
        </button>
        <button 
          className={`resource-tab ${activeTab === 'quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('quiz')}
        >
          Formative Quiz
        </button>
        <button 
          className={`resource-tab ${activeTab === 'slides' ? 'active' : ''}`}
          onClick={() => setActiveTab('slides')}
        >
          Slide Presentation Outline
        </button>
      </div>

      {/* Active Content Body */}
      <div className="workbench-panel resource-body-card">
        
        {/* TAB 1: WORKSHEET */}
        {activeTab === 'worksheet' && (
          <div className="worksheet-layout print-section">
            <div className="worksheet-header">
              <h2>{worksheet.title}</h2>
              <div className="worksheet-meta-grid">
                <div><strong>Subject:</strong> {worksheet.subject}</div>
                <div><strong>Grade Level:</strong> {worksheet.grade}</div>
                <div><strong>Student Name:</strong> ________________________</div>
                <div><strong>Date:</strong> ________________________</div>
              </div>
            </div>
            
            <div className="worksheet-divider"></div>
            
            <p className="worksheet-instructions"><strong>Instructions:</strong> {worksheet.instructions}</p>
            
            <div className="worksheet-section">
              <h3 className="w-section-title">{worksheet.section1Name}</h3>
              <p className="w-section-content formatted-multiline">{worksheet.section1Content}</p>
            </div>
            
            <div className="worksheet-section">
              <h3 className="w-section-title">{worksheet.section2Name}</h3>
              <p className="w-section-content formatted-multiline">{worksheet.section2Content}</p>
            </div>
          </div>
        )}

        {/* TAB 2: QUIZ */}
        {activeTab === 'quiz' && (
          <div className="quiz-layout print-section">
            <div className="quiz-header">
              <h2>{quiz.title}</h2>
              <div className="worksheet-meta-grid">
                <div><strong>Subject:</strong> {lesson.subject}</div>
                <div><strong>Grade Level:</strong> {lesson.grade}</div>
                <div><strong>Student Name:</strong> ________________________</div>
                <div><strong>Score:</strong> ________ / 4</div>
              </div>
            </div>
            
            <div className="worksheet-divider"></div>
            
            <div className="quiz-questions-grid">
              {quiz.questions.map((q, idx) => (
                <div key={idx} className="quiz-question-item">
                  <h4 className="q-question-text">{idx + 1}. {q.question}</h4>
                  <div className="q-options-grid">
                    {q.options.map((opt, optIdx) => (
                      <div key={optIdx} className={`q-option-row ${opt === q.answer ? 'correct-highlight-print' : ''}`}>
                        <span className="q-option-bullet">{String.fromCharCode(65 + optIdx)})</span>
                        <span className="q-option-label">{opt}</span>
                      </div>
                    ))}
                  </div>
                  <p className="answer-key-reveal no-print">
                    <strong>Answer Key:</strong> {q.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SLIDE PRESENTATION OUTLINE */}
        {activeTab === 'slides' && (
          <div className="slides-layout no-print">
            <div className="slide-split-pane">
              
              {/* Slide Selection Sidebar */}
              <div className="slides-thumbnails-sidebar">
                {slides.map((slide, idx) => (
                  <div 
                    key={slide.slideNo} 
                    className={`slide-thumb workbench-panel ${activeSlide === idx ? 'active' : ''}`}
                    onClick={() => setActiveSlide(idx)}
                  >
                    <span className="slide-thumb-num">Slide {slide.slideNo}</span>
                    <h4 className="slide-thumb-title">{slide.title}</h4>
                  </div>
                ))}
              </div>

              {/* Slide Large Preview Panel */}
              <div className="slide-preview-panel workbench-panel">
                <div className="slide-screen">
                  <div className="slide-screen-header">
                    <span className="slide-screen-number">SLIDE {slides[activeSlide].slideNo} / {slides.length}</span>
                  </div>
                  <div className="slide-screen-content">
                    <h2 className="slide-preview-title">{slides[activeSlide].title}</h2>
                    <h4 className="slide-preview-subtitle">{slides[activeSlide].subtitle}</h4>
                    
                    <ul className="slide-preview-bullet-points">
                      {slides[activeSlide].points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Speaker Notes */}
                <div className="slide-speaker-notes-box">
                  <h4 className="speaker-notes-title">💡 Teacher Presentation Notes:</h4>
                  <p className="speaker-notes-content">{slides[activeSlide].notes}</p>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ResourceGenerator;
