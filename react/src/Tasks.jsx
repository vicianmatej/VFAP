/*
 * Tasks.jsx — Správa úkolů (CRUD + tabulka + komponenty)
 *
 * CREATE  → POST /tasks
 * READ    → GET /tasks
 * UPDATE  → PUT /tasks/{id}
 * DELETE  → DELETE /tasks/{id}
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container, Row, Col, Button, Form, Table,
  Badge, Tabs, Tab, Pagination, Toast, ToastContainer
} from 'react-bootstrap';

export default function Tasks() {
  // Stav komponenty
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('title');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    dueDate: '',
    completed: false
  });
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const navigate = useNavigate();
  const API_URL = 'https://private-e05ef5-matejvician.apiary-mock.com';

  // Kontrola přihlášení + načtení dat
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchTasks();
  }, [navigate]);

  // Přefiltrování při změně dat / hledání / řazení / záložky
  useEffect(() => {
    filterAndSortTasks();
  }, [tasks, search, sortField, sortOrder, activeTab]);

  // Sestavení hlaviček s JWT tokenem
  const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  // READ — načtení úkolů
  const fetchTasks = async () => {
    try {
      const response = await fetch(`${API_URL}/tasks`, {
        headers: getHeaders()
      });
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      showSnackbar('Chyba při načítání úkolů');
    }
  };

  // Filtrování, řazení a stránkování
  const filterAndSortTasks = () => {
    let filtered = tasks.filter(task =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );

    if (activeTab === 'completed') {
      filtered = filtered.filter(task => task.completed);
    } else if (activeTab === 'active') {
      filtered = filtered.filter(task => !task.completed);
    }

    filtered.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    setFilteredTasks(filtered);
  };

  // Snackbar / Toast notifikace
  const showSnackbar = (message) => {
    setToastMessage(message);
    setShowToast(true);
  };

  // CREATE — nový úkol
  const handleCreate = async () => {
    try {
      const userId = localStorage.getItem('userId') || '1';
      const response = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          ...formData,
          userId: parseInt(userId)
        })
      });
      const newTask = await response.json();
      setTasks([newTask, ...tasks]);
      setFormData({ title: '', dueDate: '', completed: false });
      setShowForm(false);
      showSnackbar('✅ Úkol vytvořen');
    } catch (error) {
      showSnackbar('❌ Chyba při vytváření');
    }
  };

  // UPDATE — úprava úkolu
  const handleUpdate = async () => {
    try {
      const userId = localStorage.getItem('userId') || '1';
      const response = await fetch(`${API_URL}/tasks/${editingTask.id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({
          ...formData,
          userId: parseInt(userId),
          id: editingTask.id
        })
      });
      const updatedTask = await response.json();
      setTasks(tasks.map(t => t.id === editingTask.id ? updatedTask : t));
      setFormData({ title: '', dueDate: '', completed: false });
      setEditingTask(null);
      setShowForm(false);
      showSnackbar('✅ Úkol aktualizován');
    } catch (error) {
      showSnackbar('❌ Chyba při aktualizaci');
    }
  };

  // DELETE — smazání úkolu
  const handleDelete = async (id) => {
    if (!window.confirm('Opravdu chcete smazat tento úkol?')) return;
    try {
      await fetch(`${API_URL}/tasks/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      setTasks(tasks.filter(t => t.id !== id));
      showSnackbar('🗑️ Úkol smazán');
    } catch (error) {
      showSnackbar('❌ Chyba při mazání');
    }
  };

  // Otevření formuláře pro editaci
  const handleEdit = (task) => {
    setEditingTask(task);
    setFormData({ title: task.title, dueDate: task.dueDate, completed: task.completed });
    setShowForm(true);
  };

  // Odhlášení — smazání localStorage
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  // Stránkování — výpočet indexů
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredTasks.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredTasks.length / itemsPerPage);

  // Řazení sloupce
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Šablona
  return (
    <Container>
      {/* Záhlaví */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 style={{ color: '#1e293b', marginBottom: '0.25rem' }}>
                📋 Správa úkolů
              </h1>
              <p style={{ color: '#64748b', margin: 0, fontSize: '0.9rem' }}>
                Přihlášen jako: <strong>{localStorage.getItem('username')}</strong>
              </p>
            </div>
            <Button
              variant="danger"
              onClick={handleLogout}
              style={{ borderRadius: '10px', fontWeight: 600 }}
            >
              Odhlásit se
            </Button>
          </div>
        </Col>
      </Row>

      {/* Tabs — filtrování */}
      <Tabs
        activeKey={activeTab}
        onSelect={(k) => setActiveTab(k)}
        className="mb-3"
      >
        <Tab eventKey="all" title="🗂️ Všechny" />
        <Tab eventKey="active" title="⏳ Aktivní" />
        <Tab eventKey="completed" title="✅ Dokončené" />
      </Tabs>

      {/* Vyhledávání + tlačítko Nový úkol */}
      <Row className="mb-3">
        <Col md={9}>
          <div className="input-group">
            <span className="input-group-text">🔍</span>
            <Form.Control
              type="text"
              placeholder="Vyhledat úkol..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </Col>
        <Col md={3}>
          <Button
            variant="success"
            className="w-100"
            onClick={() => {
              setShowForm(true);
              setEditingTask(null);
              setFormData({ title: '', dueDate: '', completed: false });
            }}
            style={{ borderRadius: '10px', fontWeight: 600 }}
          >
            ➕ Nový úkol
          </Button>
        </Col>
      </Row>

      {/* Formulář (zobrazí se podmíněně) */}
      {showForm && (
        <div
          className="mb-4 animate-in"
          style={{
            background: 'white',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            overflow: 'hidden'
          }}
        >
          {/* Záhlaví formuláře */}
          <div style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            padding: '1rem 1.5rem',
            color: 'white',
            fontWeight: 600,
            fontSize: '1rem'
          }}>
            {editingTask ? '✏️ Upravit úkol' : '➕ Nový úkol'}
          </div>

          <div style={{ padding: '1.5rem' }}>
            <Form>
              {/* Název úkolu */}
              <Form.Group className="mb-3">
                <Form.Label>Název úkolu</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Zadejte název úkolu"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </Form.Group>

              {/* Datepicker */}
              <Form.Group className="mb-3">
                <Form.Label>📅 Datum splnění</Form.Label>
                <Form.Control
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                />
              </Form.Group>

              {/* Checkbox dokončení */}
              <Form.Group className="mb-4">
                <Form.Check
                  type="checkbox"
                  label="Označit jako dokončené"
                  checked={formData.completed}
                  onChange={(e) => setFormData({ ...formData, completed: e.target.checked })}
                />
              </Form.Group>

              <div className="d-flex gap-2">
                <Button
                  variant="primary"
                  onClick={editingTask ? handleUpdate : handleCreate}
                  style={{ borderRadius: '10px' }}
                >
                  {editingTask ? '💾 Uložit změny' : '✅ Vytvořit úkol'}
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => { setShowForm(false); setEditingTask(null); }}
                  style={{ borderRadius: '10px' }}
                >
                  Zrušit
                </Button>
              </div>
            </Form>
          </div>
        </div>
      )}

      {/* Tabulka s úkoly */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 2px 4px rgba(0,0,0,0.04)',
        overflow: 'hidden'
      }}>
        <Table striped hover responsive className="mb-0">
          <thead>
            <tr>
              {/* Kliknutí na záhlaví → řazení */}
              <th
                style={{ cursor: 'pointer', userSelect: 'none' }}
                onClick={() => handleSort('title')}
              >
                Název {sortField === 'title' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th
                style={{ cursor: 'pointer', userSelect: 'none' }}
                onClick={() => handleSort('dueDate')}
              >
                Datum {sortField === 'dueDate' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th>Stav</th>
              <th>Akce</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map(task => (
              <tr key={task.id}>
                <td style={{ fontWeight: 500 }}>{task.title}</td>
                <td style={{ color: '#64748b' }}>{task.dueDate}</td>
                <td>
                  <Badge bg={task.completed ? 'success' : 'warning'}>
                    {task.completed ? '✓ Dokončeno' : '⏳ Aktivní'}
                  </Badge>
                </td>
                <td>
                  <Button
                    size="sm"
                    onClick={() => handleEdit(task)}
                    style={{
                      background: '#f59e0b',
                      border: 'none',
                      marginRight: '6px',
                      borderRadius: '8px',
                      color: 'white',
                      fontWeight: 600
                    }}
                  >
                    Upravit
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(task.id)}
                    style={{ borderRadius: '8px' }}
                  >
                    Smazat
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>

        {/* Prázdný stav */}
        {filteredTasks.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            color: '#94a3b8'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
            <p style={{ margin: 0, fontWeight: 500 }}>Žádné úkoly nenalezeny</p>
          </div>
        )}

        {/* Stránkování */}
        {totalPages > 1 && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            padding: '1rem',
            borderTop: '1px solid #e2e8f0'
          }}>
            <Pagination>
              <Pagination.Prev
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              />
              <Pagination.Item active>{currentPage}</Pagination.Item>
              <Pagination.Item disabled>z {totalPages}</Pagination.Item>
              <Pagination.Next
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              />
            </Pagination>
          </div>
        )}
      </div>

      {/* Snackbar / Toast */}
      <ToastContainer position="bottom-center" className="p-3" style={{ zIndex: 9999 }}>
        <Toast
          show={showToast}
          onClose={() => setShowToast(false)}
          delay={3000}
          autohide
          bg="dark"
        >
          <Toast.Body className="text-white" style={{ fontWeight: 500 }}>
            {toastMessage}
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </Container>
  );
}
