import { Button, Card } from "react-bootstrap";
import "./CardPokemon.css";
import { NavLink } from "react-router";
import { useContext, useState } from "react";
import { PokemonContext } from "../contexts/PokemonContext";

const CardPokemon = ({ name, types, image, id, isFavorite }) => {
    const { addFavorite } = useContext(PokemonContext)

    return (
        <Card className="pokemon-card h-100 shadow-sm">
            <div className="card-img-wrapper">
                <Card.Img variant="top" src={image} className="pokemon-image" />
            </div>
            <Card.Body className="d-flex flex-column">
                <Card.Title className="pokemon-name text-center">{name}</Card.Title>
                <Card.Text className="pokemon-types text-center mb-4">
                    <span className="pokemon-type-badge">{types}</span>
                </Card.Text>
                <div className="mt-auto d-flex gap-2 justify-content-center">
                    <NavLink to={`/detalle/${id}`} variant="primary" className="btn btn-glow">Ver detalles</NavLink>
                    {isFavorite != undefined && <Button
                        onClick={() => {
                            addFavorite(id)
                        }}
                        variant="secondary"
                        className={` ${isFavorite ? 'btn-danger' : 'btn - secondary - glow'}`}>Favoritos</Button>}
                </div>
            </Card.Body>
        </Card>
    );
}

export { CardPokemon };