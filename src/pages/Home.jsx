import { NavLink } from "react-router";

const Home = () => {
    return (
        <>
            <p>Bienvenido a Pantalla Principal</p>
            <NavLink
                to='/personajes'
                className='btn btn-primary'
            >
                Ir al catalogo
            </NavLink>
            <NavLink
                to='/favorites'
                className='btn btn-secondary'
            >
                Ver mis favoritos
            </NavLink>
        </>
    );
}

export { Home };