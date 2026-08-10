import { useContext } from "react";
import { PokemonContext } from "../contexts/PokemonContext";
import { CardPokemon } from "../components/CardPokemon";
import { MainNavbar } from "../components/MainNavbar";
import { Container, Row, Col } from "react-bootstrap";
import { NavLink } from "react-router";
import "./Favoritos.css";

const Favoritos = () => {
    const { favoritos } = useContext(PokemonContext);

    return (
        <>
            <MainNavbar />
            <Container fluid className="favorites-page py-5">
                <div className="favorites-header px-3 px-md-5 mb-4 text-center text-md-start">
                    <h1 className="favorites-title">Mis favoritos</h1>
                    <p className="text-muted">
                        Guarda tus pokémon preferidos y vuelve a verlos cuando quieras.
                    </p>
                </div>

                {favoritos.length > 0 ? (
                    <Row className="gx-4 gy-4 justify-content-center px-3 px-md-5">
                        {favoritos.map((item) => (
                            <Col key={item.id} xs={12} sm={10} md={6} lg={4}>
                                <CardPokemon {...item} />
                            </Col>
                        ))}
                    </Row>
                ) : (
                    <div className="empty-favorites mx-auto mt-4 text-center">
                        <p className="mb-3">No hay pokemones favoritos</p>
                        <NavLink to="/personajes" className="btn btn-primary">
                            Ir al catálogo
                        </NavLink>
                    </div>
                )}
            </Container>
        </>
    );
};

export { Favoritos };