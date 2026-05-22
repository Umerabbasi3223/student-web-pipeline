import React from 'react';
import './EmployeeStats.css';
import { People, CheckCircle, Cancel, AttachMoney } from '@mui/icons-material';

const EmployeeStats = ({ stats }) => {
  return (
    <div className="stats">
      <div className="stat-item">
        <div className="stat-icon">
          <People style={{ fontSize: '2rem', color: '#4361ee' }} />
        </div>
        <div className="stat-value">{stats.total}</div>
        <div className="stat-label">Total Employees</div>
      </div>
      
      <div className="stat-item">
        <div className="stat-icon">
          <CheckCircle style={{ fontSize: '2rem', color: '#4cc9f0' }} />
        </div>
        <div className="stat-value">{stats.active}</div>
        <div className="stat-label">Active Employees</div>
      </div>
      
      <div className="stat-item">
        <div className="stat-icon">
          <Cancel style={{ fontSize: '2rem', color: '#f72585' }} />
        </div>
        <div className="stat-value">{stats.inactive}</div>
        <div className="stat-label">Inactive Employees</div>
      </div>
      
      <div className="stat-item">
        <div className="stat-icon">
          <AttachMoney style={{ fontSize: '2rem', color: '#7209b7' }} />
        </div>
        <div className="stat-value">${stats.avgSalary.toLocaleString()}</div>
        <div className="stat-label">Avg. Salary</div>
      </div>
    </div>
  );
};

export default EmployeeStats;