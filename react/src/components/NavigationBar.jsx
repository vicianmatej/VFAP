import React from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export const NavigationBar = () => (
    <Navbar expand="lg" fixed="top" className="shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid #e2e8f0' }}>
        <Container className="d-flex align-items-center">
            <Navbar.Brand as={Link} to="/" className="text-primary fw-bold" style={{ fontSize: '1.15rem' }}>
                📋 Task Manager
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="navbarNav" />
            <Navbar.Collapse id="navbarNav">
                <Nav className="ms-auto" style={{ gap: '4px' }}>
                    <Nav.Link as={Link} to="/">Domů</Nav.Link>
                    <Nav.Link as={Link} to="/login">Přihlášení</Nav.Link>
                    <Nav.Link as={Link} to="/tasks">Úkoly</Nav.Link>
                    <Nav.Link as={Link} to="/about">O nás</Nav.Link>
                    <Nav.Link as={Link} to="/references">Reference</Nav.Link>
                    <Nav.Link as={Link} to="/contact">Kontakt</Nav.Link>
                </Nav>
            </Navbar.Collapse>
        </Container>
    </Navbar>
)