import { createContext, useEffect, useState } from "react";
import { apiClient } from "../utils/api";

const PokemonContext = createContext()

const PokemonProvider = ({ children }) => {

    const [pokemons, setPokemons] = useState([])
    const [pokemonesFilter, setPokemonesFilter] = useState([])
    const [favoritos, setFavoritos] = useState([])
    const [paginados, setPaginados] = useState([])
    const [page, setPage] = useState(0)

    useEffect(() => {
        const getPoke = async () => {
            // const { data } = await apiClient.get('/pokemon?limit=1025')
            const { data } = await apiClient.get(`/pokemon?limit=20&offset=${page * 20}`)

            const pokemones = await Promise.all(data.results.map(async (item) => {
                const pokemon = await apiClient.get(item.url)

                return {
                    id: pokemon.data.id,
                    name: pokemon.data.name,
                    types: pokemon.data.types.map(item => item.type.name),
                    image: pokemon.data.sprites.other.home.front_default,
                    isFavorite: favoritos.some(poke => poke.id == pokemon.data.id),
                }
            }))

            // paginate(pokemones)
            setPokemons(pokemones)
            setPokemonesFilter(pokemones)
        }

        // const paginate = (pokemones) => {
        //     const limit = 20
        //     // const offset = 20
        //     const paginado = []

        //     for (let i = 0; i < pokemones.length; i += parseInt(limit)) {
        //         paginado.push(pokemones.slice(i, i + parseInt(limit)))
        //     }
        //     setPaginados(paginado)
        //     setPokemonesFilter(paginado[0])
        // }

        getPoke()
    }, [page])

    const getDetailPkemon = async (id) => {
        const pokemon = await apiClient.get(`/pokemon/${id}`)

        return pokemon.data;
    }

    const addFavorite = (id) => {
        const pokemon = pokemons.find(item => item.id == id)
        if (!favoritos.some(item => item.id == pokemon.id)) {

            setPokemons((prev) => prev.map(item => {
                return item.id == id ? { ...item, isFavorite: true } : item
            }))

            setPokemonesFilter((prev) => prev.map(item => {
                return item.id == id ? { ...item, isFavorite: true } : item
            }))

            setFavoritos([...favoritos, {
                name: pokemon.name,
                image: pokemon.image,
                id: pokemon.id,
                types: pokemon.types,
            }])
        }
    }

    return (
        <PokemonContext.Provider value={{
            pokemons,
            pokemonesFilter,
            getDetailPkemon,
            addFavorite,
            favoritos,
            setPokemonesFilter,
            paginados,
            page,
            setPage,
        }}>
            {children}
        </PokemonContext.Provider>
    );
}

export { PokemonProvider, PokemonContext };