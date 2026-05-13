// Login.jsx — Přihlašovací stránka

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Form, Button, Alert } from 'react-bootstrap';

export default function Login() {
  // Stav komponenty
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage]   = useState('');
  const [variant, setVariant]   = useState('');
  const [loading, setLoading]   = useState(false);

  const navigate = useNavigate();
  const API_URL = 'https://private-e05ef5-matejvician.apiary-mock.com';

  // Přihlášení — odeslání formuláře
  const handleLogin = async (e) => {
    e.preventDefault();

    // Validace polí
    if (!username || !password) {
      setMessage('Vyplňte všechna pole');
      setVariant('danger');
      return;
    }

    // Kontrola přihlašovacích údajů
    if (username !== 'admin' || password !== 'password123') {
      setMessage('Nesprávné údaje. Použijte: admin / password123');
      setVariant('danger');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      // POST /auth/login
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (response.ok) {
        const data = await response.json();

        // Uložení tokenu do localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('username', data.username);
        localStorage.setItem('userId', data.userId.toString());

        setMessage('Přihlášení úspěšné!');
        setVariant('success');

        setTimeout(() => navigate('/tasks'), 1000);
      } else {
        setMessage('Chyba přihlášení. Zkuste: admin / password123');
        setVariant('danger');
      }
    } catch (error) {
      setMessage('Chyba přihlášení. Zkuste: admin / password123');
      setVariant('danger');
    } finally {
      setLoading(false);
    }
  };

  // Šablona
  return (
    <div style={{
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem'
    }}>
      {/* Přihlašovací karta */}
      <div style={{
        width: '100%',
        maxWidth: '420px',
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 10px 40px rgba(99,102,241,0.12), 0 2px 8px rgba(0,0,0,0.06)',
        overflow: 'hidden'
      }} className="animate-in">

        {/* Horní barevný pruh */}
        <div style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          padding: '2rem',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📋</div>
          <h2 style={{ margin: 0, fontWeight: 700, fontSize: '1.5rem', color: 'white' }}>
            Task Manager
          </h2>
          <p style={{ margin: '0.5rem 0 0', opacity: 0.85, fontSize: '0.875rem' }}>
            Přihlaste se k vašemu účtu
          </p>
        </div>

        {/* Formulář */}
        <div style={{ padding: '2rem' }}>
          <Form onSubmit={handleLogin}>

            {/* Uživatelské jméno */}
            <Form.Group className="mb-3">
              <Form.Label>Uživatelské jméno</Form.Label>
              <Form.Control
                type="text"
                placeholder="Zadejte: admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <Form.Text style={{ color: '#94a3b8', fontSize: '0.78rem' }}>
                Přihlašovací jméno: <strong>admin</strong>
              </Form.Text>
            </Form.Group>

            {/* Heslo */}
            <Form.Group className="mb-4">
              <Form.Label>Heslo</Form.Label>
              <Form.Control
                type="password"
                placeholder="Zadejte: password123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Form.Text style={{ color: '#94a3b8', fontSize: '0.78rem' }}>
                Heslo: <strong>password123</strong>
              </Form.Text>
            </Form.Group>

            {/* Tlačítko přihlásit */}
            <Button
              variant="primary"
              type="submit"
              className="w-100"
              disabled={loading}
              style={{
                padding: '0.7rem',
                fontSize: '0.95rem',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none'
              }}
            >
              {loading ? '⏳ Přihlašování...' : '🔐 Přihlásit se'}
            </Button>
          </Form>

          {/* Zpráva o výsledku */}
          {message && (
            <Alert variant={variant} className="mt-3 mb-0">
              {message}
            </Alert>
          )}
        </div>
      </div>
    </div>
  );
}
