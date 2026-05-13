import { Container, Card, Form, Button, Row, Col } from 'react-bootstrap';

export function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Zpráva odeslána!');
  };

  return (
    <Container className="py-5">
      <Row>
        <Col md={6}>
          <Card className="shadow mb-4">
            <Card.Body>
              <h1 className="mb-4">Kontakt</h1>
              <div className="mb-3">
                <strong>Email:</strong> info@example.com
              </div>
              <div className="mb-3">
                <strong>Telefon:</strong> +420 123 456 789
              </div>
              <div className="mb-3">
                <strong>Adresa:</strong> Praha 1, Václavské náměstí 1
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="shadow">
            <Card.Body>
              <h3 className="mb-4">Napište nám</h3>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Jméno</Form.Label>
                  <Form.Control type="text" placeholder="Vaše jméno" required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="vas@email.cz" required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Zpráva</Form.Label>
                  <Form.Control as="textarea" rows={5} placeholder="Vaše zpráva..." required />
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100">
                  Odeslat zprávu
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
