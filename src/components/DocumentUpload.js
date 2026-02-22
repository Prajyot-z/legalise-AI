import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { FiUploadCloud, FiFile } from 'react-icons/fi';
import { analyzeDocument } from '../services/api';

function DocumentUpload({ onAnalyze }) {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const navigate = useNavigate();

  const onDrop = (acceptedFiles) => {
    setFile(acceptedFiles[0]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg'],
      'text/plain': ['.txt']
    }
  });

  const handleAnalyze = async () => {
    if (!file) return;
    
    setAnalyzing(true);
    try {
      const result = await analyzeDocument(file);
      onAnalyze(result);
      navigate('/analysis');
    } catch (error) {
      alert('Analysis failed. Please try again.');
    }
    setAnalyzing(false);
  };

  return (
    <div className="upload-container">
      <h1>Upload Legal Document</h1>
      
      <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`}>
        <input {...getInputProps()} />
        <FiUploadCloud size={48} />
        <p>Drag & drop your document here, or click to select</p>
        <small>Supports PDF, Images, and Text files</small>
      </div>

      {file && (
        <div className="file-preview">
          <FiFile />
          <span>{file.name}</span>
          <button onClick={() => setFile(null)}>Remove</button>
        </div>
      )}

      <div className="jurisdiction-select">
        <label>Select Jurisdiction:</label>
        <select>
          <option>United States</option>
          <option>United Kingdom</option>
          <option>European Union</option>
          <option>Canada</option>
          <option>Australia</option>
        </select>
      </div>

      <button 
        className="analyze-button"
        onClick={handleAnalyze}
        disabled={!file || analyzing}
      >
        {analyzing ? 'Analyzing...' : 'Analyze Document'}
      </button>
    </div>
  );
}

export default DocumentUpload;