import { Link } from "react-router-dom"
import "./header.css";
// import { tag, letter } from "../components/icons.js"

import { Tag, Letter } from "./icons"
export default function Header() {
    // console.log(tag);

    return (


        <header className="header-styling">
            <div className="logo-container">
                <Link to="/" ><img src="./pokeball_white.svg" alt="pokeball" /></Link>
                <h1>Pokédex</h1>
            </div>
            <form className="search-form" action="#">
                <div className="search-wrap">
                    <img src="./search-icon.svg" alt="search-icon" className="search-icon" />
                    <input type="search" name="search-pokemon" id="search-pokemon" placeholder="search" />
                </div>
                <button type="button" className="header__search_button"><Tag />                </button>
            </form>
        </header>

    );
}

