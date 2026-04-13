import { Link } from "react-router-dom"
import getIdFromPokemon from "../lib/getPokemonID";
import getEntryNumber from "../lib/getEntryNumber";


export default function PokemonCard({ pokemon }) {

    const id = getIdFromPokemon(pokemon.url)  /* using library/utility function */
    const artworkUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
    const entryNumber = getEntryNumber(id); /* using library/utility function */
    return (

        <Link to={"/detail/" + id}>

            <article className="pokemon-card">
                <div className="grey-bg"></div>
                <p>#{entryNumber}</p>
                <img src={artworkUrl} alt="" />
                <h2 className="first_letter_uppercase">{pokemon.name}</h2>
            </article>
        </Link >
    );
}
