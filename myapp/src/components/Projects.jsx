import { Container, Row, Col, Card } from "react-bootstrap";

function Projects() {
  return (
    <Container id="projects" className="py-5">
      <h2 className="text-center mb-4">My Projects</h2>

      <Row>

        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Project 1</Card.Title>
              <Card.Text>React Website</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Project 2</Card.Title>
              <Card.Text>Bootstrap Layout</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Project 3</Card.Title>
              <Card.Text>Portfolio Design</Card.Text>
            </Card.Body>
          </Card>
        </Col>

      </Row>
    </Container>
  );
}

export default Projects;

