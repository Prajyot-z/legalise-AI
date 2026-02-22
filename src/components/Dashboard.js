import React from 'react';
import { Link } from 'react-router-dom';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

function Dashboard() {
  const riskDistribution = {
    labels: ['Low Risk', 'Moderate', 'High Risk', 'Critical'],
    datasets: [{
      data: [45, 30, 20, 5],
      backgroundColor: ['#4CAF50', '#FFC107', '#FF5722', '#9C27B0']
    }]
  };

  const monthlyAnalysis = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Documents Analyzed',
      data: [12, 19, 15, 25, 22, 30],
      backgroundColor: '#2196F3'
    }]
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>123</h3>
          <p>Total Documents</p>
        </div>
        <div className="stat-card critical">
          <h3>8</h3>
          <p>Critical Risks Found</p>
        </div>
        <div className="stat-card safe">
          <h3>85%</h3>
          <p>Safe Documents</p>
        </div>
        <div className="stat-card">
          <h3>$47K</h3>
          <p>Potential Savings</p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Risk Distribution</h3>
          <Doughnut data={riskDistribution} />
        </div>
        <div className="chart-card">
          <h3>Monthly Analysis</h3>
          <Bar data={monthlyAnalysis} />
        </div>
      </div>

      <Link to="/upload" className="cta-button">
        Analyze New Document
      </Link>
    </div>
  );
}

export default Dashboard;