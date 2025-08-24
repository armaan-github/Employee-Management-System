import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Card, Row, Col, Button, Badge } from 'react-bootstrap';
import axios from 'axios';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import { FaEdit, FaTrash } from 'react-icons/fa';

const EmployeeDetail = () => {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const isAdmin = user && user.role === 'admin';
  const isManager = user && (user.role === 'admin' || user.role === 'manager');

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await axios.get(`/api/employees/${id}`);
        setEmployee(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching employee:', err);
        setError('Failed to fetch employee data. Please try again later.');
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await axios.delete(`/api/employees/${id}`);
        navigate('/employees');
      } catch (err) {
        console.error('Error deleting employee:', err);
        setError('Failed to delete employee. Please try again later.');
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

  if (!employee) {
    return (
      <div className="alert alert-warning my-4" role="alert">
        Employee not found.
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Employee Details</h2>
        <div>
          <Link to="/employees" className="btn btn-secondary me-2">
            Back to List
          </Link>
          {isManager && (
            <Link to={`/employees/edit/${id}`} className="btn btn-warning me-2">
              <FaEdit className="me-1" /> Edit
            </Link>
          )}
          {isAdmin && (
            <Button variant="danger" onClick={handleDelete}>
              <FaTrash className="me-1" /> Delete
            </Button>
          )}
        </div>
      </div>

      <Card>
        <Card.Body>
          <Row className="mb-4">
            <Col md={6}>
              <h4>{employee.firstName} {employee.lastName}</h4>
              <p className="text-muted">{employee.position}</p>
              <Badge bg={getStatusBadgeVariant(employee.status)} className="mb-3">
                {employee.status}
              </Badge>
            </Col>
            <Col md={6} className="text-md-end">
              <p>Employee ID: {employee._id}</p>
              <p>Joined: {format(new Date(employee.hireDate), 'MMMM dd, yyyy')}</p>
            </Col>
          </Row>

          <hr />

          <Row className="mb-4">
            <Col md={6}>
              <h5>Contact Information</h5>
              <p><strong>Email:</strong> {employee.email}</p>
              <p><strong>Phone:</strong> {employee.phone || 'Not provided'}</p>
            </Col>
            <Col md={6}>
              <h5>Employment Details</h5>
              <p><strong>Department:</strong> {employee.department}</p>
              <p><strong>Position:</strong> {employee.position}</p>
              <p><strong>Salary:</strong> ${employee.salary.toLocaleString()}</p>
            </Col>
          </Row>

          <h5>Address</h5>
          {employee.address && (
            <address>
              {employee.address.street && (
                <>
                  {employee.address.street}<br />
                </>
              )}
              {employee.address.city && employee.address.state && (
                <>
                  {employee.address.city}, {employee.address.state} {employee.address.zipCode}<br />
                </>
              )}
              {employee.address.country && (
                <>
                  {employee.address.country}
                </>
              )}
              {!employee.address.street && 
               !employee.address.city && 
               !employee.address.state && 
               !employee.address.country && 'No address provided'}
            </address>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default EmployeeDetail;
