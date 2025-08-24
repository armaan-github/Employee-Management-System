import React, { useEffect, useState } from 'react';
import { Table, Button, Form, InputGroup, Badge, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaSearch, FaEye, FaEdit, FaTrash } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');
  const [departments, setDepartments] = useState([]);
  
  const { user } = useAuth();
  const isAdmin = user && (user.role === 'admin');
  const isManager = user && (user.role === 'manager' || user.role === 'admin');

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await axios.get('/api/employees');
        setEmployees(response.data);
        setFilteredEmployees(response.data);
        
        // Extract unique departments
        const uniqueDepartments = [...new Set(response.data.map(emp => emp.department))];
        setDepartments(uniqueDepartments);
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching employees:', err);
        setError('Failed to fetch employee data. Please try again later.');
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  useEffect(() => {
    const results = employees.filter(employee => {
      const matchesSearch = 
        employee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.position.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDepartment = 
        filterDepartment === '' || employee.department === filterDepartment;
      
      return matchesSearch && matchesDepartment;
    });
    
    setFilteredEmployees(results);
  }, [searchTerm, filterDepartment, employees]);

  const handleDeleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await axios.delete(`/api/employees/${id}`);
        setEmployees(employees.filter(employee => employee._id !== id));
        toast.success('Employee deleted successfully');
      } catch (err) {
        console.error('Error deleting employee:', err);
        toast.error('Failed to delete employee');
      }
    }
  };

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'on leave':
        return 'warning';
      case 'terminated':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger my-4" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4">Employees</h2>
      
      <Row className="mb-4">
        <Col md={6}>
          <InputGroup>
            <InputGroup.Text><FaSearch /></InputGroup.Text>
            <Form.Control
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={4}>
          <Form.Select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
          >
            <option value="">All Departments</option>
            {departments.map((dept, index) => (
              <option key={index} value={dept}>{dept}</option>
            ))}
          </Form.Select>
        </Col>
        <Col md={2}>
          {isManager && (
            <Link to="/employees/add" className="btn btn-primary w-100">
              Add Employee
            </Link>
          )}
        </Col>
      </Row>
      
      {filteredEmployees.length === 0 ? (
        <div className="alert alert-info">
          No employees found matching your search criteria.
        </div>
      ) : (
        <div className="table-responsive">
          <Table striped hover>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Position</th>
                <th>Department</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee._id}>
                  <td>{`${employee.firstName} ${employee.lastName}`}</td>
                  <td>{employee.email}</td>
                  <td>{employee.position}</td>
                  <td>{employee.department}</td>
                  <td>
                    <Badge bg={getStatusBadgeVariant(employee.status)}>
                      {employee.status}
                    </Badge>
                  </td>
                  <td>
                    <Link to={`/employees/${employee._id}`} className="btn btn-sm btn-info me-2" title="View">
                      <FaEye />
                    </Link>
                    {isManager && (
                      <Link to={`/employees/edit/${employee._id}`} className="btn btn-sm btn-warning me-2" title="Edit">
                        <FaEdit />
                      </Link>
                    )}
                    {isAdmin && (
                      <Button
                        variant="danger"
                        size="sm"
                        title="Delete"
                        onClick={() => handleDeleteEmployee(employee._id)}
                      >
                        <FaTrash />
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default Employees;
