import { useContext, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { CardPokemon } from "../components/CardPokemon";
import { PokemonContext } from "../contexts/PokemonContext";
import { MainNavbar } from "../components/MainNavbar";
import "./Personajes.css";

const Personajes = () => {

    const {
        pokemons,
        pokemonesFilter,
        setPokemonesFilter,
        paginados,
    } = useContext(PokemonContext)

    const [page, setPage] = useState(0)

    const buscador = (e) => {
        const pookemonEncontrado = pokemons.filter(poke => poke.name.toLowerCase().includes(e.target.value.toLowerCase())).slice(0, 20)

        if (e.target.value == '') {
            setPokemonesFilter(paginados[page])
        } else {
            setPokemonesFilter(pookemonEncontrado)
        }
    }

    const irAdelante = () => {
        setPage(prev => prev + 1)
        setPokemonesFilter(paginados[page + 1])
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    const irAtras = () => {
        setPage((prev) => prev == 0 ? prev : prev - 1)
        setPokemonesFilter(paginados[page - 1])
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    return (
        <>
            <MainNavbar />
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
                    {pokemonesFilter?.map(item => (
                        <Col key={item.name} xs={12} sm={10} md={6} lg={4} xl={3} className="pokemon-card-col">
                            <CardPokemon {...item} />
                        </Col>
                    ))}
                </Row>
                <button onClick={irAdelante}>Ir Siguiente</button>
                <button onClick={irAtras}>Ir Atras</button>
            </Container>
        </>
    );
}

export { Personajes };