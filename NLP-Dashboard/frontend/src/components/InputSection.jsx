import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';

const SAMPLE_TEXTS = [
  {
    title: "Steve Jobs & Apple",
    text: "Apple Inc. was founded by Steve Jobs, Steve Wozniak, and Ronald Wayne in April 1976 in Los Altos, California. The company designs, develops, and sells consumer electronics and software worldwide."
  },
  {
    title: "Space Exploration",
    text: "NASA launched the James Webb Space Telescope from French Guiana on December 25, 2021. Astronomers observe distant galaxies, exploring ancient cosmic structures and exoplanetary atmospheres."
  },
  {
    title: "AI & Computing",
    text: "Google DeepMind and OpenAI are advancing artificial intelligence rapidly. Researchers in London and San Francisco develop transformer neural networks that understand complex multilingual texts."
  }
];

export default function InputSection({ 
  text, 
  setText, 
  onAnalyze, 
  onFileUpload, 
  isAnalyzing, 
  uploadedFileInfo 
}) {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files[0]);
    }
  };

  return (
    <div className="glass-card">
      <div className="card-header">
        <div className="card-title-wrap">
          <div className="card-title-icon">
            <Sparkles size={18} />
          </div>
          <div>
            <h2 className="card-title">Input & Document Processing</h2>
            <p className="card-subtitle">Enter raw text or upload a document (.txt, .pdf, .docx) for unified NLP parsing</p>
          </div>
        </div>
      </div>

      <div className="input-section-grid">
        <div className="text-editor-container">
          <textarea
            className="nlp-textarea"
            placeholder="Enter or paste your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isAnalyzing}
          />
          
          <div className="editor-footer">
            <div className="sample-pills">
              <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Presets:</span>
              {SAMPLE_TEXTS.map((s, idx) => (
                <button
                  key={idx}
                  className="sample-pill-btn"
                  onClick={() => setText(s.text)}
                  type="button"
                >
                  {s.title}
                </button>
              ))}
            </div>

            <div className="char-counter">
              <span>{wordCount} words</span> &bull; <span>{charCount} chars</span>
            </div>
          </div>
        </div>

        {/* Drag & Drop Upload */}
        <div
          className={`dropzone-area ${isDragOver ? 'drag-over' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".txt,.pdf,.docx,.doc"
            style={{ display: 'none' }}
          />

          <div className="dropzone-icon">
            <UploadCloud size={24} />
          </div>

          <div className="dropzone-title">
            {uploadedFileInfo ? `Uploaded: ${uploadedFileInfo.name}` : 'Drag & Drop Document'}
          </div>
          
          <div className="dropzone-desc">
            {uploadedFileInfo ? 'Click to replace document' : 'or click to browse from device'}
          </div>

          <div className="file-type-tags">
            <span className="file-type-tag">TXT</span>
            <span className="file-type-tag">PDF</span>
            <span className="file-type-tag">DOCX</span>
          </div>

          {uploadedFileInfo && (
            <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px', color: '#34d399', fontSize: '0.74rem' }}>
              <CheckCircle2 size={14} />
              <span>Loaded ({uploadedFileInfo.type.toUpperCase()})</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
