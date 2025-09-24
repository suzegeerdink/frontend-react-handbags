function ButtonComponent({buttonText, disabled}) {


    return (
        <button
            onClick={() => console.log(buttonText)}
            disabled={disabled === "true"}>
            {buttonText}
        </button>
    )
}

export default ButtonComponent