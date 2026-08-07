import { useContext, useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { CardPokemon } from "../components/CardPokemon";
import { PokemonContext } from "../contexts/PokemonContext";
import "./Personajes.css";

const Personajes = () => {
    const [pokemons, setPokemons] = useState([])
    const [pokemonesFilter, setPokemonesFilter] = useState([])
    const { getPokemons } = useContext(PokemonContext)

    useEffect(() => {
        const getPoke = async () => {
            let pokemonesApi = await getPokemons();
            setPokemons(pokemonesApi)
            setPokemonesFilter(pokemonesApi)
        }

        getPoke();
    }, [getPokemons])

    const buscador = (e) => {
        const pookemonEncontrado = pokemons.filter(poke => poke.name.toLowerCase().includes(e.target.value.toLowerCase()))
        setPokemonesFilter(pookemonEncontrado)
    }

    return (
        <Container fluid className="personajes-page py-5">
            <div className="page-header text-center mb-5">
                <div className="badge-glow mb-3">PokéDex</div>
                <h1 className="display-5 fw-bold">Explora tu colección de personajes</h1>
                <p className="text-light opacity-85 mx-auto mt-3 page-subtitle">
                    Un paseo visual por los pokémon más icónicos, con estilo moderno y colores vibrantes.
                </p>

                <div className="search-panel mx-auto mt-4">
                    <div className="search-card p-3 d-flex flex-column flex-sm-row align-items-stretch gap-3">
                        <div className="search-icon-wrapper d-flex align-items-center justify-content-center">
                            <span className="search-icon">🔎</span>
                        </div>
                        <div className="flex-fill">
                            <h2 className="search-title mb-1">Buscar por nombre</h2>
                            <p className="search-note mb-3">Escribe el nombre del pokémon y encuentra tu favorito al instante.</p>
                            <div className="d-flex gap-2 flex-column flex-md-row">
                                <input
                                    type="search"
                                    className="form-control search-input"
                                    placeholder="Ej: Pikachu"
                                    onChange={buscador}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Row className="pokemon-grid gx-4 gy-4 justify-content-center">
                {pokemonesFilter.map(item => (
                    <Col key={item.name} xs={12} sm={10} md={6} lg={4} xl={3} className="pokemon-card-col">
                        <CardPokemon {...item} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export { Personajes };