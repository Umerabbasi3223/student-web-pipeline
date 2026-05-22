import React from 'react';
import useForm from '../hooks/useForm';
import './EmployeeForm.css';
const EmployeeForm = ({ onSubmit, initialData = {}, isEditing = false }) => {
  const employeeSchema = {
    name: '',
    email: '',
    position: '',
    department: 'Engineering',
    salary: '',
    status: 'Active',
    ...initialData
  };

  const validateForm = (data) => {
    const errors = {};
    
    if (!data.name.trim()) errors.name = 'Name is required';
    if (!data.email.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Invalid email format';
    if (!data.position.trim()) errors.position = 'Position is required';
    if (!data.salary || data.salary <= 0) errors.salary = 'Valid salary is required';
    
    return errors;
  };

  const { formData, errors, handleChange, handleSubmit } = useForm(employeeSchema, validateForm);

  const departments = [
    'Engineering',
    'Marketing',
    'Sales',
    'Human Resources',
    'Finance',
    'Operations',
    'Product'
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card">
      <h2 className="card-title">
        <i className="fas fa-user-edit"></i>
        {isEditing ? 'Edit Employee' : 'Add New Employee'}
      </h2>
      
      <div className="form-group">
        <label htmlFor="name" className="form-label">Full Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`form-input ${errors.name ? 'error' : ''}`}
          placeholder="Enter full name"
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </div>
      
      <div className="form-group">
        <label htmlFor="email" className="form-label">Email Address *</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`form-input ${errors.email ? 'error' : ''}`}
          placeholder="Enter email address"
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>
      
      <div className="form-group">
        <label htmlFor="position" className="form-label">Position *</label>
        <input
          type="text"
          id="position"
          name="position"
          value={formData.position}
          onChange={handleChange}
          className={`form-input ${errors.position ? 'error' : ''}`}
          placeholder="Enter job position"
        />
        {errors.position && <span className="error-text">{errors.position}</span>}
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="department" className="form-label">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="form-input"
          >
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="salary" className="form-label">Salary ($) *</label>
          <input
            type="number"
            id="salary"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            className={`form-input ${errors.salary ? 'error' : ''}`}
            placeholder="Enter salary"
            min="0"
          />
          {errors.salary && <span className="error-text">{errors.salary}</span>}
        </div>
      </div>
      
      <div className="form-group">
        <label className="form-label">Status</label>
        <div className="radio-group">
          <label className="radio-label">
            <input
              type="radio"
              name="status"
              value="Active"
              checked={formData.status === 'Active'}
              onChange={handleChange}
            />
            <span className="radio-text">Active</span>
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="status"
              value="Inactive"
              checked={formData.status === 'Inactive'}
              onChange={handleChange}
            />
            <span className="radio-text">Inactive</span>
          </label>
        </div>
      </div>
      
      <div className="action-buttons">
        {isEditing && (
          <button type="button" className="btn btn-secondary" onClick={() => {}}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Update Employee' : 'Add Employee'}
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;