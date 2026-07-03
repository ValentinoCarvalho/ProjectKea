import "./DisplayMath.css"

export const DisplayMath = (props) => {
    return (
        <>
            <section className="displayMath">
                <h3>{props.equation}</h3>
            </section>
        </>
    )
}