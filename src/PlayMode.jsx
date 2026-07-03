import { DisplayMath } from "./elements/DisplayMath/DisplayMath"
import { HeaderNavInGame } from "./elements/HeaderNavInGame/HeaderNavInGame"
import { HeaderNavOne } from "./elements/HeaderNavOne/HeaderNavOne"
import { NumberKeyboard } from "./elements/NumberKeyboard/NumberKeyboard"

export const PlayMode = () => {
    let equationDataN1
    let equationDataN2
    let equationDisplay
    let equationSolution
    function createEquation() {
         equationDataN1 = Math.floor(Math.random() * 10 + 1)
         equationDataN2 = Math.floor(Math.random() * 10 + 1)
         equationDisplay = `${equationDataN1} + ${equationDataN2}`
         equationSolution = equationDataN1 + equationDataN2
    }
    createEquation()

    return (
        <>
            <section className="screenContent">
                <HeaderNavInGame />
                <DisplayMath equation={equationDisplay} />
                <NumberKeyboard />
            </section>
        </>)
}