export default function TextAbout({ species }) {

    const cleaned = species.flavor_text_entries[9].flavor_text
        .replace(/[^\p{L}\p{N}.,\s]/gu, '')  // keep letters (incl. é), numbers, . , spaces
        .replace(/\s+/g, ' ')               // normalize whitespace
        .trim()
        .toLowerCase()
        .replace(/(^\p{L})|(\.\s+\p{L})/gu, match => match.toUpperCase());

    return (
        <p className="about_text">{cleaned}</p>
    )
}

