import React from 'react';

import { Edit, Delete, Visibility } from '@mui/icons-material';
import './EmployeeList.css';
const EmployeeList = ({ employees, onEdit, onDelete, onView }) => {
  if (employees.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <i className="fas fa-users"></i>
          <h3>No Employees Found</h3>
          <p>Add your first employee to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-title">
        <i className="fas fa-list"></i>
        Employee List ({employees.length})
      </h2>
      
      <div className="table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Position</th>
              <th>Department</th>
              <th>Status</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(employee => (
              <tr key={employee.id}>
                <td>
                  <div className="employee-info">
                    <div className="employee-name">{employee.name}</div>
                    <div className="employee-email">{employee.email}</div>
                  </div>
                </td>
                <td>{employee.position}</td>
                <td>{employee.department}</td>
                <td>
                  <span className={`status status-${employee.status.toLowerCase()}`}>
                    {employee.status}
                  </span>
                </td>
                <td>${employee.salary.toLocaleString()}</td>
                <td>
                  <div className="actions">
                    <button 
                      className="btn btn-sm btn-secondary"
                      onClick={() => onView(employee.id)}
                      title="View Details"
                    >
                      <Visibility fontSize="small" />
                    </button>
                    <button 
                      className="btn btn-sm btn-warning"
                      onClick={() => onEdit(employee.id)}
                      title="Edit"
                    >
                      <Edit fontSize="small" />
                    </button>
                    <button 
                      className="btn btn-sm btn-danger"
                      onClick={() => onDelete(employee.id)}
                      title="Delete"
                    >
                      <Delete fontSize="small" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeList;