
function ColorConverter({onChange, output}) {

    return (
        <>
            <form className="converter-form">
                <input onChange={onChange}
                type="text" className="color-input" />
            </form>
            <p className="output-color">{output}</p>
        </>
    )
}

export default ColorConverter;