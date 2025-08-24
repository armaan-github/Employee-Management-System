import React, { useState } from 'react';
import { Card, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import axios from 'axios';

const passwordSchema = Yup.object().shape({
  currentPassword: Yup.string().required('Current password is required'),
  newPassword: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('New password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
    .required('Confirm password is required')
});

const Profile = () => {
  const { user, logout } = useAuth();
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  if (!user) {
    return (
      <div className="alert alert-info my-4" role="alert">
        Please log in to view your profile.
      </div>
    );
  }

  const handlePasswordSubmit = async (values, { setSubmitting, resetForm }) => {
    setError('');
    
    try {
      const response = await axios.post('/api/auth/change-password', {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword
      });
      
      toast.success('Password changed successfully. Please log in again.');
      resetForm();
      setIsEditing(false);
      
      // Force logout after password change
      setTimeout(() => {
        logout();
      }, 2000);
      
    } catch (error) {
      console.error('Error changing password:', error);
      
      const errorMessage = 
        error.response && error.response.data.message 
          ? error.response.data.message 
          : 'Failed to change password. Please try again.';
      
      setError(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="mb-4">My Profile</h2>
      
      <Row>
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">User Information</h5>
            </Card.Header>
            <Card.Body>
              <Row className="mb-3">
                <Col sm={3}>
                  <strong>Name:</strong>
                </Col>
                <Col sm={9}>
                  {user.name}
                </Col>
              </Row>
              <Row className="mb-3">
                <Col sm={3}>
                  <strong>Email:</strong>
                </Col>
                <Col sm={9}>
                  {user.email}
                </Col>
              </Row>
              <Row>
                <Col sm={3}>
                  <strong>Role:</strong>
                </Col>
                <Col sm={9}>
                  <span className="text-capitalize">{user.role}</span>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {!isEditing ? (
            <Card className="mb-4">
              <Card.Header>
                <h5 className="mb-0">Security</h5>
              </Card.Header>
              <Card.Body>
                <p>You can update your password to keep your account secure.</p>
                <Button 
                  variant="primary"
                  onClick={() => setIsEditing(true)}
                >
                  Change Password
                </Button>
              </Card.Body>
            </Card>
          ) : (
            <Card className="mb-4">
              <Card.Header>
                <h5 className="mb-0">Change Password</h5>
              </Card.Header>
              <Card.Body>
                {error && <Alert variant="danger">{error}</Alert>}
                
                <Formik
                  initialValues={{ 
                    currentPassword: '', 
                    newPassword: '', 
                    confirmPassword: '' 
                  }}
                  validationSchema={passwordSchema}
                  onSubmit={handlePasswordSubmit}
                >
                  {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    isSubmitting,
                  }) => (
                    <Form onSubmit={handleSubmit}>
                      <Form.Group className="mb-3">
                        <Form.Label>Current Password</Form.Label>
                        <Form.Control
                          type="password"
                          name="currentPassword"
                          value={values.currentPassword}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          isInvalid={touched.currentPassword && errors.currentPassword}
                        />
                        {touched.currentPassword && errors.currentPassword && (
                          <Form.Control.Feedback type="invalid">
                            {errors.currentPassword}
                          </Form.Control.Feedback>
                        )}
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>New Password</Form.Label>
                        <Form.Control
                          type="password"
                          name="newPassword"
                          value={values.newPassword}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          isInvalid={touched.newPassword && errors.newPassword}
                        />
                        {touched.newPassword && errors.newPassword && (
                          <Form.Control.Feedback type="invalid">
                            {errors.newPassword}
                          </Form.Control.Feedback>
                        )}
                      </Form.Group>

                      <Form.Group className="mb-4">
                        <Form.Label>Confirm New Password</Form.Label>
                        <Form.Control
                          type="password"
                          name="confirmPassword"
                          value={values.confirmPassword}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          isInvalid={touched.confirmPassword && errors.confirmPassword}
                        />
                        {touched.confirmPassword && errors.confirmPassword && (
                          <Form.Control.Feedback type="invalid">
                            {errors.confirmPassword}
                          </Form.Control.Feedback>
                        )}
                      </Form.Group>

                      <div className="d-flex">
                        <Button 
                          variant="secondary" 
                          className="me-2"
                          onClick={() => setIsEditing(false)}
                        >
                          Cancel
                        </Button>
                        <Button 
                          type="submit" 
                          variant="primary"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? 'Updating...' : 'Update Password'}
                        </Button>
                      </div>
                    </Form>
                  )}
                </Formik>
              </Card.Body>
            </Card>
          )}
        </Col>

        <Col lg={4}>
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Account Information</h5>
            </Card.Header>
            <Card.Body>
              <p>
                <strong>Member Since:</strong><br />
                {new Date(user.createdAt).toLocaleDateString()}
              </p>
              <p>
                <strong>Account Type:</strong><br />
                <span className="text-capitalize">{user.role}</span> Account
              </p>
              <div className="mb-3">
                <strong>Permissions:</strong>
                <ul className="mt-1">
                  {user.role === 'admin' && (
                    <>
                      <li>Create, edit, and delete employees</li>
                      <li>View all employee records</li>
                      <li>Manage user accounts</li>
                    </>
                  )}
                  {user.role === 'manager' && (
                    <>
                      <li>Create and edit employees</li>
                      <li>View all employee records</li>
                    </>
                  )}
                  {user.role === 'user' && (
                    <>
                      <li>View employee records</li>
                    </>
                  )}
                </ul>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Profile;
