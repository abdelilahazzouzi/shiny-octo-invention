import React, { useState } from 'react';
import { SparklesIcon, ImageIcon, WandIcon, XIcon, CheckIcon } from '../utils/icons';

const ImageGenerator = ({ lessonTitle, onClose }) => {
  const [prompt, setPrompt] = useState(`Educational visual for: ${lessonTitle || 'Science experiment'}`);
  const [style, setStyle] = useState('Cartoon / Clip Art');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);

  const styles = ['Cartoon / Clip Art', 'Photorealistic', 'Diagram / Infographic', 'Watercolor', '3D Render'];

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setGeneratedImage(null);

    // Simulate API call to image generation service
    setTimeout(() => {
      // Using picsum photos as a placeholder for a "generated" image
      const randomId = Math.floor(Math.random() * 1000);
      setGeneratedImage(`https://picsum.photos/seed/${randomId}/800/600`);
      setIsGenerating(false);
    }, 2500);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content image-gen-modal workbench-panel animate-fade-in">
        <div className="modal-header">
          <div className="flex-center" style={{ gap: '0.5rem' }}>
            <WandIcon size={24} className="accent-text glow-sparkle" />
            <h2 className="title-gradient m-0">AI Visual Studio</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <XIcon size={20} />
          </button>
        </div>

        <div className="modal-body">
          <p className="subtitle" style={{ marginTop: 0, marginBottom: '1.5rem' }}>
            Create custom worksheets, slide visuals, or classroom decorations instantly.
          </p>

          <form onSubmit={handleGenerate} className="image-gen-form">
            <div className="form-group">
              <label className="form-label">What do you want to see?</label>
              <textarea
                className="form-control text-area-large"
                rows="3"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A cute cartoon cell with organelles labeled..."
              />
            </div>

            <div className="form-group">
              <label className="form-label">Visual Style</label>
              <div className="flex-wrap" style={{ gap: '0.5rem' }}>
                {styles.map(s => (
                  <button
                    key={s}
                    type="button"
                    className={`pill-btn ${style === s ? 'active' : ''}`}
                    onClick={() => setStyle(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-accent btn-glow full-width" disabled={isGenerating}>
              {isGenerating ? (
                <>
                  <div className="loader-spinner"></div>
                  Generating Visual...
                </>
              ) : (
                <>
                  <SparklesIcon size={18} />
                  Generate Image
                </>
              )}
            </button>
          </form>

          <div className="image-result-area">
            {isGenerating && (
              <div className="generating-placeholder">
                <div className="loader-orbit">
                  <div className="orbit-center"><ImageIcon size={30} /></div>
                  <div className="orbit-ring ring-1"></div>
                  <div className="orbit-ring ring-2"></div>
                </div>
                <p className="loading-text">Painting pixels...</p>
              </div>
            )}
            
            {generatedImage && !isGenerating && (
              <div className="generated-image-container animate-fade-in">
                <img src={generatedImage} alt={prompt} className="generated-image" />
                <div className="image-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => alert('Image saved to desktop!')}>
                    Download
                  </button>
                  <button className="btn btn-primary btn-sm" onClick={() => {
                    alert('Image attached to lesson context!');
                    onClose();
                  }}>
                    <CheckIcon size={16} /> Add to Lesson
                  </button>
                </div>
              </div>
            )}

            {!generatedImage && !isGenerating && (
              <div className="empty-state-placeholder">
                <ImageIcon size={48} style={{ opacity: 0.3 }} />
                <p>Your generated visual will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;
