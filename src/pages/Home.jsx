import { NavLink } from "react-router";
import { Container, Row, Col } from "react-bootstrap";
import "./Home.css";

const Home = () => {
    return (
        <main className="home-page">
            <Container>
                <Row className="align-items-center gx-4">
                    <Col lg={6} className="mb-4 mb-lg-0">
                        <section className="home-hero">
                            <span className="hero-eyebrow">Bienvenido</span>
                            <h1 className="hero-title">Tu PokéDex</h1>
                            <p className="hero-copy">
                                Explora pokémon, guarda tus favoritos y navega entre categorías con una interfaz limpia y rápida.
                            </p>
                            <div className="hero-actions d-flex flex-column flex-sm-row gap-3">
                                <NavLink to="/personajes" className="btn btn-primary btn-lg">
                                    Ver catálogo
                                </NavLink>
                                <NavLink to="/favorites" className="btn btn-outline-secondary btn-lg">
                                    Favoritos
                                </NavLink>
                            </div>
                        </section>
                    </Col>
                    <Col lg={6}>
                        <section className="hero-visual">
                            <span className="hero-shape shape-1" />
                            <span className="hero-shape shape-2" />
                            <div className="hero-floating-group">
                                <span className="floating-pokemon floating-1" />
                                <span className="floating-pokemon floating-2" />
                                <span className="floating-pokemon floating-3" />
                            </div>
                            <div className="hero-pokemon-art">
                                <div className="poke-ball" />
                            </div>
                        </section>
                    </Col>
                </Row>
            </Container>
        </main>
    );
};

export { Home };