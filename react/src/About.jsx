import { Container, Card } from 'react-bootstrap';

export function About() {
  return (
    <Container className="py-5">
      <Card className="shadow">
        <Card.Body>
          <h1 className="mb-4">O nás</h1>
          <p className="lead">
            Jsme tým vývojářů zaměřený na vytváření moderních webových aplikací
            s využitím nejnovějších technologií jako Angular, React a další.
          </p>
          <p className="mt-3">
            Naše mise je poskytovat kvalitní řešení, která pomáhají firmám
            digitalizovat jejich procesy a zlepšovat produktivitu.
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}
