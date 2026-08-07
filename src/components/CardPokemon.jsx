import { Button, Card } from "react-bootstrap";
import "./CardPokemon.css";

const CardPokemon = ({ name, types, image }) => {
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
                    <Button variant="primary" className="btn-glow">Ver detalles</Button>
                    <Button variant="secondary" className="btn-secondary-glow">Favoritos</Button>
                </div>
            </Card.Body>
        </Card>
    );
}

export { CardPokemon };