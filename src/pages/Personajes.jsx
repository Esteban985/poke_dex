import { useContext, useEffect, useState } from "react";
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
        page,
        setPage,
    } = useContext(PokemonContext)

    const buscador = (e) => {
        const pookemonEncontrado = pokemons.filter(poke => poke.name.toLowerCase().includes(e.target.value.toLowerCase())).slice(0, 20)

        if (e.target.value == '') {
            // setPokemonesFilter(paginados[page])
            setPokemonesFilter(pokemons)
        } else {
            setPokemonesFilter(pookemonEncontrado)
        }
    }

    const irAdelante = () => {
        // setPage(prev => prev == paginados.length - 1 ? prev : prev + 1)
        setPage(prev => pokemons.length < 20 ? prev : prev + 1)
        // setPokemonesFilter(paginados[page == paginados.length - 1 ? page : page + 1])
        setPokemonesFilter(pokemons)
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    const irAtras = () => {
        // setPage((prev) => prev == 0 ? prev : prev - 1)
        setPage((prev) => prev == 0 ? prev : prev - 1)
        // setPokemonesFilter(paginados[page == 0 ? page : page - 1])
        setPokemonesFilter(pokemons)
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    useEffect(() => {
        // setPokemonesFilter(paginados[page])
        setPokemonesFilter(pokemons)
    }, [])

    const loading = pokemons.length === 0 && paginados.length === 0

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

                <div className="content-area">
                    {loading && (
                        <div className="loading-overlay">
                            <div className="loading-card text-center">
                                <div className="pokeball-loader" aria-hidden="true">
                                    <span className="pokeball-center"></span>
                                </div>
                                <p className="loading-title mt-4">Cargando tu Pokécolección...</p>
                                <p className="loading-subtitle">Preparando los mejores pokémones para que lleguen en un instante.</p>
                            </div>
                        </div>
                    )}

                    <Row className="pokemon-grid gx-4 gy-4 justify-content-center">
                        {pokemonesFilter?.map(item => (
                            <Col key={item.name} xs={12} sm={10} md={6} lg={4} xl={3} className="pokemon-card-col">
                                <CardPokemon {...item} />
                            </Col>
                        ))}
                    </Row>

                    <div className="pagination-panel mt-4">
                        <button
                            className="btn-secondary-glow pagination-button"
                            onClick={irAtras}
                            disabled={page === 0}
                        >
                            ← Anterior
                        </button>
                        <div className="pagination-info">
                            <span>Página</span>
                            <strong>{page + 1}</strong>
                            <span>de</span>
                            {/* <strong>{paginados.length || 1}</strong> */}
                            <strong>{68}</strong>
                        </div>
                        <button
                            className="btn-glow pagination-button"
                            onClick={irAdelante}
                            disabled={page === paginados.length - 1}
                        >
                            Siguiente →
                        </button>
                    </div>
                </div>
            </Container>
        </>
    );
}

export { Personajes };