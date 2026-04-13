export default function AboutSection({ pokemonInfoData }) {
    console.log(pokemonInfoData);
    const text_color = `text_color-${pokemonInfoData.types[0].type.name}`

    return (
        <section className="margin__top section_about">
            <h2 className={text_color}>About </h2>
            <section className="section__inside_about">
                <div className="card_inside">
                    <figure className="flex-display">
                        <img src="/weight.svg" alt="Weight" />
                        <figcaption>
                            <p>{pokemonInfoData.weight / 10} kg</p>
                        </figcaption>
                    </figure>
                    <h3>Weight</h3>
                </div>
                <div className="card_inside">
                    <figure className="flex-display">
                        <img src="/straighten.svg" alt="straighten" />
                        <figcaption>
                            <p>{pokemonInfoData.height / 10} m</p>
                        </figcaption>
                    </figure>
                    <h3>Height</h3>
                </div>
                <div className="card_inside">
                    <ul className="ul__abilities">

                        {pokemonInfoData.abilities.map((item) => <li key={item.ability.name}>{item.ability.name}</li>)}
                    </ul>
                    <h3>Moves</h3>
                </div>
            </section>
        </section>

    );
}