function TileComponent({textAlinea, titleTile, img}) {

    let paragraphs;
    if (Array.isArray(textAlinea)) {
        paragraphs = textAlinea;
    } else {
        paragraphs = [textAlinea];
    }

    // ^ maakt van de tekstalinea's een array als het nog geen array is, anders doet .map() niet wat het moet doen.


    return(
        <section>
            <h2>{titleTile}</h2>
            {paragraphs.map((paragraaf, indexnummer) => (
                <p key={indexnummer}>{paragraaf}</p>
            ))}
            {img && (<img src={img} alt={titleTile} />)}
        </section>
    )

    // ^ vervolgens map je over de paragrafen heen door middel van een index [0, 1, 2, etc.] React heeft een 'key' nodig om te weten welk item (in dit geval paragraaf) waar hoort.

    // renders een afbeelding alléén (&&) als er een afbeelding (img) in de TileComponent JXS-bestand staat.
}

export default TileComponent;
