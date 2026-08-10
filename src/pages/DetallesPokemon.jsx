import { useContext, useEffect, useState } from "react";
import { PokemonContext } from "../contexts/PokemonContext";
import { NavLink, useParams } from "react-router";
import { Container, Row, Col, Card, Badge, Spinner, ProgressBar } from "react-bootstrap";
import "./DetallesPokemon.css";

const DetallesPokemon = () => {
    const { getDetailPkemon } = useContext(PokemonContext);
    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        const getData = async () => {
            try {
                setLoading(true);
                const response = await getDetailPkemon(id);
                setPokemon(response);
            } catch (err) {
                setError("No se pudo cargar el Pokémon. Intenta de nuevo más tarde.");
            } finally {
                setLoading(false);
            }
        };

        getData();
    }, [getDetailPkemon, id]);

    const image =
        pokemon?.sprites?.other?.home?.front_default ||
        pokemon?.sprites?.other?.dream_world?.front_default ||
        pokemon?.sprites?.front_default;

    const types = pokemon?.types?.map((item) => item.type.name) || [];
    const abilities = pokemon?.abilities?.map((item) => item.ability.name) || [];
    const stats = pokemon?.stats?.map((item) => ({
        label: item.stat.name,
        value: item.base_stat,
    })) || [];

    if (loading) {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </Spinner>
            </div>
        );
    }

    if (error) {
        return (
            <Container className="details-page">
                <p className="text-danger">{error}</p>
            </Container>
        );
    }

    if (!pokemon) {
        return null;
    }

    return (
        <div className="details-page">
            <Container>
                <Row className="justify-content-center mb-4">
                    <Col xs={12} lg={10}>
                        <div className="d-flex align-items-center justify-content-between flex-column flex-md-row gap-2">
                            <div>
                                <h1 className="pokemon-name-title">{pokemon.name}</h1>
                                <p className="text-muted mb-2">
                                    #{pokemon.id} · {types.join(" / ")}
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {types.map((type) => (
                                        <Badge key={type} pill bg="secondary" className="pokemon-type-badge">
                                            {type}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <NavLink className="btn btn-outline-secondary" to="/personajes">
                                    Volver
                                </NavLink>
                            </div>
                        </div>
                    </Col>
                </Row>

                <Row className="justify-content-center">
                    <Col xs={12} lg={10}>
                        <Card className="details-card p-3">
                            <Row className="g-0 align-items-center">
                                <Col xs={12} md={5}>
                                    <div className="pokemon-image-wrapper">
                                        <img src={image} alt={pokemon.name} className="pokemon-image" />
                                    </div>
                                </Col>
                                <Col xs={12} md={7}>
                                    <Card.Body className="py-4 px-3 px-md-4">
                                        <div className="mb-3">
                                            <div className="d-flex gap-2 flex-wrap">
                                                <span className="detail-pill">Altura: {pokemon.height / 10} m</span>
                                                <span className="detail-pill">Peso: {pokemon.weight / 10} kg</span>
                                                <span className="detail-pill">Base XP: {pokemon.base_experience}</span>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <h5 className="stats-title">Habilidades</h5>
                                            <div className="d-flex flex-wrap gap-2">
                                                {abilities.map((name) => (
                                                    <Badge key={name} bg="info" className="ability-pill text-dark">
                                                        {name}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <h5 className="stats-title">Estadísticas</h5>
                                            <div className="stats-list">
                                                {stats.map((item) => (
                                                    <div key={item.label} className="mb-3">
                                                        <div className="d-flex justify-content-between align-items-center mb-1">
                                                            <span className="stat-label text-capitalize">{item.label}</span>
                                                            <strong>{item.value}</strong>
                                                        </div>
                                                        <ProgressBar now={item.value} max={200} className="stat-bar" />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="small text-muted">Datos cargados desde PokéAPI para el perfil del Pokémon.</div>
                                    </Card.Body>
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export { DetallesPokemon };