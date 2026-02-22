import React from 'react';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler } from 'chart.js';
import ReportGenerator from './ReportGenerator';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler);

function RiskAnalysis({ document }) {
  if (!document) {
    return <div className="analysis-container">No document to analyze</div>;
  }

  const riskData = {
    labels: ['Financial', 'Privacy', 'Liability', 'Termination', 'Intellectual Property', 'Compliance'],
    datasets: [{
      label: 'Risk Score',
      data: [75, 85, 60, 40, 70, 55],
      backgroundColor: 'rgba(255, 99, 132, 0.2)',
      borderColor: 'rgba(255, 99, 132, 1)'
    }]
  };

  const redFlags = [
    { severity: 'critical', clause: 'Unlimited liability clause detected in Section 7.2' },
    { severity: 'high', clause: 'No termination rights for user in Section 12' },
    { severity: 'moderate', clause: 'Broad data sharing permissions in Privacy Policy' }
  ];

  return (
    <div className="analysis-container">
      <h1>Document Analysis Results</h1>
      
      <div className="risk-overview">
        <div className="overall-score critical">
          <h2>82</h2>
          <p>Overall Risk Score</p>
          <span className="risk-label">HIGH RISK</span>
        </div>
        
        <div className="risk-chart">
          <Radar data={riskData} />
        </div>
      </div>

      <div className="red-flags">
        <h2>🚨 Red Flags Detected</h2>
        {redFlags.map((flag, index) => (
          <div key={index} className={`flag-item ${flag.severity}`}>
            <span className="severity-badge">{flag.severity.toUpperCase()}</span>
            <p>{flag.clause}</p>
          </div>
        ))}
      </div>

      <div className="plain-english">
        <h2>📝 Plain English Summary</h2>
        <div className="summary-card">
          <h3>What this means for you:</h3>
          <ul>
            <li>You could be held financially responsible for unlimited damages</li>
            <li>The company can terminate your account anytime without notice</li>
            <li>Your personal data may be shared with third parties</li>
            <li>You cannot cancel the contract for the first 12 months</li>
          </ul>
        </div>
      </div>

      <div className="recommendations">
        <h2>💡 Recommendations</h2>
        <ul>
          <li>Negotiate to add a liability cap before signing</li>
          <li>Request mutual termination rights</li>
          <li>Ask for specific data usage limitations</li>
          <li>Consider legal consultation for high-risk clauses</li>
        </ul>
      </div>

      <ReportGenerator analysisData={document} />
    </div>
  );
}

export default RiskAnalysis;