import React, { useState, useEffect } from 'react';
import { PlayIcon, PauseIcon, ChevronLeftIcon, ChevronRightIcon, XIcon, ClockIcon } from '../utils/icons';

const LivePresenter = ({ lesson, setTab }) => {
  const duration = lesson.duration || 60;
  
  // Distribute timing
  const warmTime = Math.max(5, Math.round(duration * 0.15));
  const instructionTime = Math.round(duration * 0.35);
  const practiceTime = Math.round(duration * 0.35);
  const assessmentTime = duration - warmTime - instructionTime - practiceTime;

  const phases = [
    { name: 'Warm-Up Focus', durationMinutes: warmTime, key: 'warmup', content: lesson.warmup, instructions: 'Engage students and activate prior knowledge. Have students discuss in pairs or write down initial thoughts.' },
    { name: 'Direct Instruction', durationMinutes: instructionTime, key: 'instruction', content: lesson.instruction, instructions: 'Deliver the core terms and concept definitions. Guide checkpoints on the board.' },
    { name: 'Active Practice', durationMinutes: practiceTime, key: 'practice', content: lesson.practice, instructions: 'Walk the room, checking on student groups. Help scaffold formulas or definitions.' },
    { name: 'Formative Assessment', durationMinutes: assessmentTime, key: 'assessment', content: lesson.assessment, instructions: 'Conduct exit tickets or group wrap-ups. Measure lesson mastery.' }
  ];

  const [activeStep, setActiveStep] = useState(0);
  const [secondsRemaining, setSecondsRemaining] = useState(phases[0].durationMinutes * 60);
  const [isActive, setIsActive] = useState(false);

  const activePhase = phases[activeStep];

  useEffect(() => {
    // Reset timer when changing phase
    setSecondsRemaining(phases[activeStep].durationMinutes * 60);
    setIsActive(false);
  }, [activeStep]);

  useEffect(() => {
    let interval = null;
    if (isActive && secondsRemaining > 0) {
      interval = setInterval(() => {
        setSecondsRemaining((seconds) => seconds - 1);
      }, 1000);
    } else if (secondsRemaining === 0) {
      setIsActive(false);
      // Optional sound chime or alarm
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.3);
      } catch (e) {
        console.log("Audio API not supported or blocked");
      }
    }
    return () => clearInterval(interval);
  }, [isActive, secondsRemaining]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setSecondsRemaining(activePhase.durationMinutes * 60);
    setIsActive(false);
  };

  const nextStep = () => {
    if (activeStep < phases.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  const prevStep = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  // Format MM:SS
  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const totalProgress = (secondsRemaining / (activePhase.durationMinutes * 60)) * 100;

  return (
    <div className="live-presenter-overlay">
      
      {/* Top Banner Control Header */}
      <header className="presenter-header">
        <div className="presenter-title-group">
          <span className="badge badge-subject">{lesson.subject}</span>
          <h2 className="presenter-lesson-title">{lesson.title}</h2>
        </div>
        
        <button 
          className="btn-icon exit-btn" 
          onClick={() => setTab('details')}
          title="Exit Teaching Mode"
        >
          <XIcon size={24} />
        </button>
      </header>

      {/* Main Core Content Grid */}
      <main className="presenter-body-grid">
        
        {/* Left Side: Active Plan Content */}
        <section className="presenter-content-section workbench-panel">
          <div className="step-badge-row">
            <span className="step-index-pill">PHASE {activeStep + 1} OF {phases.length}</span>
            <span className="step-name-badge">{activePhase.name}</span>
          </div>

          <div className="presenter-scrollable-content">
            <h1 className="active-phase-title">{activePhase.name}</h1>
            <p className="active-phase-tip">💡 <strong>Goal:</strong> {activePhase.instructions}</p>
            <div className="presenter-formatted-text formatted-multiline">
              {activePhase.content}
            </div>
          </div>

          {/* Navigation Controls footer */}
          <div className="presenter-navigation-footer flex-between">
            <button 
              className="btn btn-secondary btn-sm" 
              onClick={prevStep}
              disabled={activeStep === 0}
            >
              <ChevronLeftIcon size={16} />
              Previous Phase
            </button>
            <div className="step-indicators-circles">
              {phases.map((_, i) => (
                <div key={i} className={`step-circle ${activeStep === i ? 'active' : ''} ${i < activeStep ? 'completed' : ''}`} />
              ))}
            </div>
            <button 
              className="btn btn-primary btn-sm" 
              onClick={nextStep}
              disabled={activeStep === phases.length - 1}
            >
              Next Phase
              <ChevronRightIcon size={16} />
            </button>
          </div>
        </section>

        {/* Right Side: Large Timer Ring & Action Panel */}
        <section className="presenter-timer-section workbench-panel">
          <div className="timer-ring-container">
            <svg className="timer-svg" viewBox="0 0 200 200">
              {/* Background Circle */}
              <circle cx="100" cy="100" r="85" className="timer-ring-bg" />
              {/* Animated Progress Circle */}
              <circle 
                cx="100" 
                cy="100" 
                r="85" 
                className="timer-ring-fill" 
                style={{
                  strokeDasharray: 534,
                  strokeDashoffset: 534 - (534 * totalProgress) / 100
                }}
              />
            </svg>
            <div className="timer-numbers-box">
              <span className="timer-clock"><ClockIcon size={18} /> TIMER</span>
              <h2 className="timer-countdown">{formatTime(secondsRemaining)}</h2>
              <span className="timer-sublabel">{activePhase.durationMinutes} Minutes total</span>
            </div>
          </div>

          {/* Play, Pause, Reset Controls */}
          <div className="timer-controls-row">
            <button 
              className={`btn timer-play-btn ${isActive ? 'paused' : 'active'}`} 
              onClick={toggleTimer}
            >
              {isActive ? <PauseIcon size={20} /> : <PlayIcon size={20} />}
              {isActive ? 'PAUSE TIMER' : 'START TIMER'}
            </button>
            
            <button className="btn btn-secondary" onClick={resetTimer}>
              RESET
            </button>
          </div>

          {/* Quick Clipboard Reminders / Materials */}
          <div className="presenter-quick-materials workbench-panel">
            <h4>📦 Quick Materials Reference:</h4>
            <ul className="quick-materials-list">
              {lesson.materials && lesson.materials.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        </section>

      </main>
    </div>
  );
};

export default LivePresenter;
