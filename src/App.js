import React, { useState } from 'react';
import useEmployees from './hooks/useEmployees';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import EmployeeStats from './components/EmployeeStats';
import SearchBar from './components/SearchBar';
import Notification from './components/Notification';


const App = () => {
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);
  
  const {
    employees,
    filteredEmployees,
    stats,
    notification,
    searchTerm,
    setSearchTerm,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    getEmployeeById,
    clearNotification
  } = useEmployees();

  const handleAddEmployee = (employeeData) => {
    addEmployee(employeeData);
  };

  const handleEditEmployee = (employeeData) => {
    if (editingEmployee) {
      updateEmployee(editingEmployee.id, employeeData);
      setEditingEmployee(null);
    }
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      deleteEmployee(id);
    }
  };

  const handleStartEdit = (id) => {
    const employee = getEmployeeById(id);
    if (employee) {
      setEditingEmployee(employee);
    }
  };

  const handleViewEmployee = (id) => {
    const employee = getEmployeeById(id);
    if (employee) {
      setViewingEmployee(employee);
    }
  };

  const handleCloseModal = () => {
    setViewingEmployee(null);
    setEditingEmployee(null);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="container">
      <Notification 
        notification={notification}
        onClose={clearNotification}
      />
      
      <header>
        <div className="logo">
          <i className="fas fa-users-cog"></i>
          <h1>Employee Manager</h1>
        </div>
        <p className="subtitle">
          A modern system to manage employee records with smooth CRUD operations using custom React hooks
        </p>
      </header>

      <EmployeeStats stats={stats} />
      
      <div className="app-container">
        <div className="form-section">
          <EmployeeForm
            onSubmit={editingEmployee ? handleEditEmployee : handleAddEmployee}
            initialData={editingEmployee || {}}
            isEditing={!!editingEmployee}
          />
          
          {editingEmployee && (
            <button
              className="btn btn-secondary"
              onClick={handleCloseModal}
              style={{ marginTop: '15px', width: '100%' }}
            >
              Cancel Edit
            </button>
          )}
        </div>
        
        <div className="list-section">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onClearSearch={handleClearSearch}
          />
          
          <EmployeeList
            employees={filteredEmployees}
            onEdit={handleStartEdit}
            onDelete={handleDeleteEmployee}
            onView={handleViewEmployee}
          />
        </div>
      </div>

      {viewingEmployee && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Employee Details</h3>
              <button className="modal-close" onClick={handleCloseModal}>×</button>
            </div>
            <div className="modal-body">
              <div className="detail-group">
                <label>Name:</label>
                <span>{viewingEmployee.name}</span>
              </div>
              <div className="detail-group">
                <label>Email:</label>
                <span>{viewingEmployee.email}</span>
              </div>
              <div className="detail-group">
                <label>Position:</label>
                <span>{viewingEmployee.position}</span>
              </div>
              <div className="detail-group">
                <label>Department:</label>
                <span>{viewingEmployee.department}</span>
              </div>
              <div className="detail-group">
                <label>Salary:</label>
                <span>${viewingEmployee.salary.toLocaleString()}</span>
              </div>
              <div className="detail-group">
                <label>Status:</label>
                <span className={`status status-${viewingEmployee.status.toLowerCase()}`}>
                  {viewingEmployee.status}
                </span>
              </div>
              <div className="detail-group">
                <label>Join Date:</label>
                <span>{viewingEmployee.joinDate}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer>
        <p>Employee Management System v1.0 • Built with React and Custom Hooks</p>
        <p className="footer-note">
          Data is persisted in localStorage • Total records: {employees.length}
        </p>
      </footer>
    </div>
  );
};

export default App;