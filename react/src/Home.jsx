
import { Container, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <Container className="py-5">
      {/* Karta s úvodním textem */}
      <div style={{
        textAlign: 'center',
        maxWidth: '700px',
        margin: '0 auto'
      }}>
        {/* Ikona */}
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📋</div>

        {/* Hlavní nadpis */}
        <h1 style={{
          fontSize: '2.25rem',
          fontWeight: 800,
          color: '#1e293b',
          letterSpacing: '-0.5px',
          marginBottom: '1rem'
        }}>
          Task Manager
        </h1>

        <p style={{
          fontSize: '1.05rem',
          color: '#64748b',
          marginBottom: '2.5rem',
          lineHeight: 1.7
        }}>
          Moderní aplikace pro správu úkolů vytvořená v <strong>Reactu</strong>
          {' '}s využitím Apiary mock API.
        </p>

        {/* Mřížka funkcí */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2.5rem',
          textAlign: 'left'
        }}>
          {/* Každá funkce = karta */}
          {[
            { icon: '🔐', title: 'JWT autentizace', desc: 'Přihlášení a localStorage' },
            { icon: '🔀', title: 'Routing', desc: '6 stránek bez reloadu' },
            { icon: '📡', title: 'CRUD API', desc: 'Create, Read, Update, Delete' },
            { icon: '📊', title: 'Tabulka', desc: 'Hledání, řazení, stránkování' },
            { icon: '📅', title: 'Datepicker', desc: 'Výběr data splnění' },
            { icon: '🔔', title: 'Snackbar', desc: 'Toast notifikace' },
          ].map((item, index) => (
            <div key={index} style={{
              background: 'white',
              borderRadius: '12px',
              padding: '1.25rem',
              border: '1px solid #e2e8f0',
              boxShadow: '0 2px 4px rgba(0,0,0,0.04)'
            }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{item.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1e293b' }}>
                {item.title}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.25rem' }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>

        <Button
          as={Link}
          to="/login"
          size="lg"
          style={{
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none',
            borderRadius: '12px',
            padding: '0.85rem 2.5rem',
            fontWeight: 700,
            fontSize: '1rem',
            boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)'
          }}
        >
          🚀 Přejít na přihlášení
        </Button>
      </div>
    </Container>
  );
}
