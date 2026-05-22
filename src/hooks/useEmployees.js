import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import useLocalStorage from './useLocalStorage';

const useEmployees = () => {
  const [employees, setEmployees] = useLocalStorage('employees', []);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  // Filter employees when search term changes
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredEmployees(employees);
    } else {
      const filtered = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredEmployees(filtered);
    }
  }, [searchTerm, employees]);

  // Calculate stats
  const stats = {
    total: employees.length,
    active: employees.filter(emp => emp.status === 'Active').length,
    inactive: employees.filter(emp => emp.status === 'Inactive').length,
    avgSalary: employees.length > 0
      ? Math.round(employees.reduce((sum, emp) => sum + emp.salary, 0) / employees.length)
      : 0
  };

  // Add new employee
  const addEmployee = (employeeData) => {
    const newEmployee = {
      id: uuidv4(),
      ...employeeData,
      joinDate: new Date().toISOString().split('T')[0]
    };
    
    setEmployees([...employees, newEmployee]);
    showNotification(`Employee ${employeeData.name} added successfully!`, 'success');
    return newEmployee;
  };

  // Update existing employee
  const updateEmployee = (id, updatedData) => {
    const updatedEmployees = employees.map(emp =>
      emp.id === id ? { ...emp, ...updatedData } : emp
    );
    
    setEmployees(updatedEmployees);
    showNotification(`Employee ${updatedData.name || 'information'} updated successfully!`, 'success');
    return updatedData;
  };

  // Delete employee
  const deleteEmployee = (id) => {
    const employeeToDelete = employees.find(emp => emp.id === id);
    const updatedEmployees = employees.filter(emp => emp.id !== id);
    
    setEmployees(updatedEmployees);
    showNotification(`Employee ${employeeToDelete?.name} deleted successfully!`, 'warning');
    return employeeToDelete;
  };

  // Get employee by ID
  const getEmployeeById = (id) => {
    return employees.find(emp => emp.id === id);
  };

  // Show notification
  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    
    // Auto-hide notification after 3 seconds
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  // Clear notification
  const clearNotification = () => {
    setNotification({ show: false, message: '', type: '' });
  };

  return {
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
    clearNotification,
    showNotification
  };
};

export default useEmployees;