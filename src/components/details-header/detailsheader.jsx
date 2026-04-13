import { Link } from "react-router-dom";
import "./detailheader.css";
import getEntryNumber from "../../lib/getEntryNumber";

export default function DetailsHeader({ pokemonInfoData }) {

    const entryNumber = getEntryNumber(pokemonInfoData.id.toString());

    return (
        <header className="div__header_styling">
            <Link to="/" >
                <img src="../../back2-arrow.svg" alt="arrow-back" /></Link>
            <h2 className="text_color--white"> {pokemonInfoData.forms[0].name}</h2>
            <p className="text_color--white">#{entryNumber}</p>

        </header>

    )

}