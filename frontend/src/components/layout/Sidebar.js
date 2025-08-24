import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaHome, FaUsers, FaUser, FaPlus } from 'react-icons/fa';

const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuth();

  const isAdmin = user && (user.role === 'admin' || user.role === 'manager');

  const getLinkClass = (path) => {
    return `sidebar-link d-flex align-items-center ${location.pathname === path ? 'active' : ''}`;
  };

  return (
    <div className="sidebar text-white p-3">
      <div className="text-center mb-4">
        <h5>Menu</h5>
      </div>
      <Nav className="flex-column">
        <Nav.Item>
          <Link to="/" className={getLinkClass('/')}>
            <FaHome className="me-2" /> Dashboard
          </Link>
        </Nav.Item>
        <Nav.Item>
          <Link to="/employees" className={getLinkClass('/employees')}>
            <FaUsers className="me-2" /> Employees
          </Link>
        </Nav.Item>
        {isAdmin && (
          <Nav.Item>
            <Link to="/employees/add" className={getLinkClass('/employees/add')}>
              <FaPlus className="me-2" /> Add Employee
            </Link>
          </Nav.Item>
        )}
        <Nav.Item>
          <Link to="/profile" className={getLinkClass('/profile')}>
            <FaUser className="me-2" /> My Profile
          </Link>
        </Nav.Item>
      </Nav>
    </div>
  );
};

export default Sidebar;
