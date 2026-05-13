import { Container, Card, Row, Col } from 'react-bootstrap';

export function References() {
  const references = [
    {
      company: 'Firma ABC s.r.o.',
      text: 'Výborná spolupráce, profesionální přístup a kvalitní výsledky. Doporučujeme!'
    },
    {
      company: 'XYZ Corporation',
      text: 'Díky jejich řešení jsme zvýšili produktivitu o 40%. Skvělá práce!'
    },
    {
      company: 'Tech Solutions',
      text: 'Moderní technologie a rychlá implementace. Jsme velmi spokojeni.'
    }
  ];

  return (
    <Container className="py-5">
      <h1 className="mb-4">Reference</h1>
      <Row>
        {references.map((ref, index) => (
          <Col md={12} key={index} className="mb-3">
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>{ref.company}</Card.Title>
                <Card.Text className="text-muted">
                  "{ref.text}"
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
