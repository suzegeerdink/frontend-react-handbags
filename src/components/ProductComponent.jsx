function ProductComponent({spanText, img, titleBag, price}) {

    return (
        <article>
            <span>{spanText}</span>
            <img src={img} alt={titleBag} />
            <p>{titleBag}</p>
            <h4>{price}</h4>
        </article>
    )
}

export default ProductComponent;