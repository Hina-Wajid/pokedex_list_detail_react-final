export default function StatSection({ pokemonInfoData }) {

    const text_color = `text_color-${pokemonInfoData.types[0].type.name}`

    function widthbase(num) {
        let e = ((num / 230) * 100) + "%";
        return e;
    }

    function statsname(name) {
        if (name == "hp") return "HP"
        if (name == "attack") return "ATK"
        if (name == "defense") return "DEF"
        if (name == "special-attack") return "SATK"
        if (name == "special-defense") return "SDEF"
        if (name == "speed") return "SPD"
        return name;
    }
    return (
        <section className="section__stats">
            <h2 className={text_color}>Base Stats</h2>
            <table className="table__stats">
                <tbody className="table__stats">
                    {pokemonInfoData.stats.map(pokeStats =>
                        <tr key={pokeStats.stat.name}>
                            <th className={text_color}>{statsname(pokeStats.stat.name)}</th>
                            <td><p>{pokeStats.base_stat}</p></td>
                            <td>
                                <div className={"progress_wrapper background-" + pokemonInfoData.types[0].type.name + "-light"}  >
                                    <div className={"progress_bar background-" + pokemonInfoData.types[0].type.name} style={{ width: widthbase(pokeStats.base_stat) }}></div>
                                </div>
                            </td>
                        </tr>
                    )}</tbody>
            </table>
        </section>
    );
}

/*                 ${pokemonInfoData.stats.map(pokeStats =>
 
                    `<tr><th class ="${text_color}">${statsname(pokeStats.stat.name)}</th><td><label for="">${pokeStats.base_stat}</label></td><td><div class= "progress_wrapper background-${pokemonInfoData.types[0].type.name}-light"  >
  <div class= "progress_bar background-${pokemonInfoData.types[0].type.name}" style ="width:${(pokeStats.base_stat / 230) * 100}%"></div>
</div></td></tr>`).join(" ")} */