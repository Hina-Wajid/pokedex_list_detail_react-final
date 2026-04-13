import { useEffect, useState } from "react";

export default function useFetch(url) {
    const [data, setData] = useState(null);

    async function fetchPokemon(url) {
        const response = await fetch(url);
        const json = await response.json();
        setData(json);

    }

    useEffect(() => {
        fetchPokemon(url)
    }, [])


    return { data }
}

