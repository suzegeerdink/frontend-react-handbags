function TileComponent({children, img, titleImg}) {

    return(
        <section>
            {children}
            {img && (<img src={img} alt={titleImg} />)}
        </section>
    )

    // renders een afbeelding alléén (&&) als er een afbeelding (img) in de TileComponent JXS-bestand staat.
}

export default TileComponent;
