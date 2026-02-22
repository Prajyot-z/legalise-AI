import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import DocumentUpload from './components/DocumentUpload';
import RiskAnalysis from './components/RiskAnalysis';
import DocumentHistory from './components/DocumentHistory';
import Authentication from './components/Authentication';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentDocument, setCurrentDocument] = useState(null);

  if (!isAuthenticated) {
    return <Authentication onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <Router>
      <div className="app">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<DocumentUpload onAnalyze={setCurrentDocument} />} />
            <Route path="/analysis" element={<RiskAnalysis document={currentDocument} />} />
            <Route path="/history" element={<DocumentHistory />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;