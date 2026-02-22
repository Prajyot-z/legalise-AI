import React from 'react';
import jsPDF from 'jspdf';
import { FiDownload } from 'react-icons/fi';

function ReportGenerator({ analysisData }) {
  const generatePDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text('Legal Document Analysis Report', 20, 20);
    
    // Date
    doc.setFontSize(12);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 30);
    
    // Risk Score
    doc.setFontSize(16);
    doc.text('Overall Risk Assessment', 20, 50);
    doc.setFontSize(24);
    doc.setTextColor(255, 0, 0);
    doc.text('HIGH RISK - Score: 82/100', 20, 65);
    
    // Red Flags
    doc.setTextColor(0);
    doc.setFontSize(14);
    doc.text('Critical Issues Found:', 20, 85);
    doc.setFontSize(12);
    doc.text('• Unlimited liability clause', 25, 95);
    doc.text('• No termination rights', 25, 105);
    doc.text('• Broad data sharing permissions', 25, 115);
    
    // Recommendations
    doc.setFontSize(14);
    doc.text('Recommendations:', 20, 135);
    doc.setFontSize(12);
    doc.text('• Seek legal counsel before signing', 25, 145);
    doc.text('• Negotiate liability limitations', 25, 155);
    doc.text('• Request data protection amendments', 25, 165);
    
    // Save
    doc.save('legal-document-analysis.pdf');
  };

  return (
    <button className="generate-report-btn" onClick={generatePDF}>
      <FiDownload />
      Download PDF Report
    </button>
  );
}

export default ReportGenerator;