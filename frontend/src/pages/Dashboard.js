import React, { useEffect, useState } from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaUsers, FaUserTie, FaUserClock } from 'react-icons/fa';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    onLeaveEmployees: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await axios.get('/api/employees');
        const employees = response.data;
        
        // Calculate statistics
        const total = employees.length;
        const active = employees.filter(emp => emp.status === 'active').length;
        const onLeave = employees.filter(emp => emp.status === 'on leave').length;
        
        setStats({
          totalEmployees: total,
          activeEmployees: active,
          onLeaveEmployees: onLeave
        });
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching employees:', err);
        setError('Failed to fetch employee data. Please try again later.');
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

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

  const isAdmin = user && (user.role === 'admin' || user.role === 'manager');

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>
      
      <Row>
        <Col md={4}>
          <Card className="mb-4 text-center">
            <Card.Body>
              <div className="display-4 text-primary mb-2">
                <FaUsers />
              </div>
              <h5>Total Employees</h5>
              <h2>{stats.totalEmployees}</h2>
              <Link to="/employees" className="btn btn-outline-primary mt-2">
                View All
              </Link>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card className="mb-4 text-center">
            <Card.Body>
              <div className="display-4 text-success mb-2">
                <FaUserTie />
              </div>
              <h5>Active Employees</h5>
              <h2>{stats.activeEmployees}</h2>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card className="mb-4 text-center">
            <Card.Body>
              <div className="display-4 text-warning mb-2">
                <FaUserClock />
              </div>
              <h5>Employees on Leave</h5>
              <h2>{stats.onLeaveEmployees}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {isAdmin && (
        <Row>
          <Col>
            <Card>
              <Card.Header as="h5">Quick Actions</Card.Header>
              <Card.Body>
                <p>Manage your employee records with these quick actions.</p>
                <Link to="/employees/add" className="btn btn-primary me-2">
                  Add New Employee
                </Link>
                <Link to="/employees" className="btn btn-secondary">
                  View All Employees
                </Link>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </div>
  );
};

export default Dashboard;
