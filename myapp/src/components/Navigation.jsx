import { Navbar, Nav } from "react-bootstrap";
function Navigation() {
  return (
    <Navbar>
        <Nav className="flex-row gap-3">
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#">About</Nav.Link>
            <Nav.Link href="#">Contact</Nav.Link>
        </Nav>
    </Navbar>
  );
}

export default Navigation;