import { useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import './detail.css'
import DetailsHeader from "../../components/details-header/detailsheader";
import GalleryDetail from "../../components/gallery/gallerydetail";
import TypePill from "../../components/pokemon_detail_info_card/typepill";
import AboutSection from "../../components/pokemon_detail_info_card/about_section";
import TextAbout from "../../components/pokemon_detail_info_card/text_about";
import StatSection from "../../components/pokemon_detail_info_card/stat_section";


export default function DetailPokemon() {
    const { id } = useParams();



    const { data: pokemonInfoData, loading, error } = useFetch("https://pokeapi.co/api/v2/pokemon/" + id)
    const { data: species } = useFetch("https://pokeapi.co/api/v2/pokemon-species/" + id)


    const backgroundColorClass = pokemonInfoData ? `background-${pokemonInfoData.types[0].type.name}` : "";


    console.log(pokemonInfoData);
    return (

        pokemonInfoData && (
            <div className={"wrapper-detail " + backgroundColorClass} >
                <DetailsHeader pokemonInfoData={pokemonInfoData} />
                <main className="main__pokemon-detail" id="main__pokemon-detail">
                    <GalleryDetail sprites={pokemonInfoData.sprites} />
                    <article className="about_article">
                        <TypePill pokemonInfoData={pokemonInfoData} />
                        <AboutSection pokemonInfoData={pokemonInfoData} />
                        {species && <TextAbout species={species} />}  {/* conditional rendering */}
                        <StatSection pokemonInfoData={pokemonInfoData} />
                    </article>
                </main>
            </div >
        )

    );
}

/*   */