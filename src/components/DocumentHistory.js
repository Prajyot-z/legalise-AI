import React from 'react';
import { FiFileText, FiAlertTriangle, FiCheckCircle } from 'react-icons/fi';

function DocumentHistory() {
  const historyItems = [
    {
      id: 1,
      name: 'Employment Contract - TechCorp',
      date: '2024-01-15',
      riskScore: 85,
      status: 'critical'
    },
    {
      id: 2,
      name: 'Apartment Lease Agreement',
      date: '2024-01-10',
      riskScore: 35,
      status: 'low'
    },
    {
      id: 3,
      name: 'Software License Agreement',
      date: '2024-01-05',
      riskScore: 65,
      status: 'moderate'
    }
  ];

  const getRiskIcon = (status) => {
    return status === 'critical' ? <FiAlertTriangle /> : <FiCheckCircle />;
  };

  return (
    <div className="history-container">
      <h1>Document History</h1>
      
      <div className="history-list">
        {historyItems.map(item => (
          <div key={item.id} className={`history-item ${item.status}`}>
            <div className="item-icon">
              <FiFileText />
            </div>
            <div className="item-details">
              <h3>{item.name}</h3>
              <p>Analyzed on {item.date}</p>
            </div>
            <div className="item-risk">
              {getRiskIcon(item.status)}
              <span>Risk Score: {item.riskScore}</span>
            </div>
            <button className="view-button">View Report</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DocumentHistory;