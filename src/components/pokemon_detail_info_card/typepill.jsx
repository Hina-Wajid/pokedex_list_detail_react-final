export default function TypePill({ pokemonInfoData }) {
    console.log(pokemonInfoData);

    return (
        <div className="pil_wrapper margin__top">
            {pokemonInfoData.types.map((thistype) => <p className={"pil background-" + thistype.type.name} key={thistype.type.name} > {thistype.type.name}</p>)}
        </div>

    );
}
/*     {pokemonInfoData.types.map((thistype) => <p className={"pil background-{thistype.type.name}"  key = { thistype.type.name } > { thistype.type.name }</p>`)}
        */