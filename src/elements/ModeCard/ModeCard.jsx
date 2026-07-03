import "./ModeCard.css"

export const ModeCard = (props)=>{
    return(
        <div className="modeCard">
            <div className="cardText">
                <p>{props.mode}:</p>
                <p>{props.level}</p>
            </div>
            <p className="mathSymbol">{props.content}</p>
        </div>
    )
}