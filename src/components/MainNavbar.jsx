import { Container, Navbar, Nav } from "react-bootstrap";
import { NavLink } from "react-router";
import "./MainNavbar.css";

const MainNavbar = () => {
    return (
        <Navbar expand="lg" className="main-navbar px-3 px-md-4 shadow-sm">
            <Container fluid>
                <Navbar.Brand className="brand-title">PokéDex</Navbar.Brand>
                <Navbar.Toggle aria-controls="main-navbar-nav" />
                <Navbar.Collapse id="main-navbar-nav">
                    <Nav className="ms-auto align-items-center gap-2">
                        <Nav.Link as={NavLink} to="/" end className="nav-item-link">
                            Inicio
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/personajes" className="nav-item-link">
                            Catalogo
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/favorites" className="nav-item-link">
                            Favoritos
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export { MainNavbar };