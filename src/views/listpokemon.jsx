import useFetch from "../hooks/useFetch"
import PokemonCard from "../components/pokemoncard";
import Header from "../components/header/Header.jsx";


export default function ListPokemon() {
    const { data, loading, error } = useFetch("https://pokeapi.co/api/v2/pokemon");
    return (
        <>
            <Header />
            <main className="wrapper-listview">

                <div className="main-dom">
                    <ul className="pokeList">
                        {data && data.results.map(pokemon => <li key={pokemon.url}><PokemonCard pokemon={pokemon} /></li>)}
                    </ul>
                </div>
            </main >
        </>
    );
}