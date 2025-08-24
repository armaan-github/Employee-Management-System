import React from 'react';
import { Outlet } from 'react-router-dom';
import { Container } from 'react-bootstrap';

const PublicLayout = () => {
  return (
    <Container fluid className="auth-container p-0">
      <Outlet />
    </Container>
  );
};

export default PublicLayout;
