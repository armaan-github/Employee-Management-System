import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import { Container, Row, Col } from 'react-bootstrap';

const PrivateLayout = () => {
  return (
    <div>
      <Header />
      <Container fluid>
        <Row>
          <Col md={3} lg={2} className="px-0">
            <Sidebar />
          </Col>
          <Col md={9} lg={10} className="main-content">
            <Outlet />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default PrivateLayout;
