import "./NumberKeyboard.css"

import { useState } from "react";

export const NumberKeyboard = (props, answerData) => {

    const [inputNumberArray, setInputNumberArray] = useState([]);

    function inputNumber(number) {
        setInputNumberArray([...inputNumberArray, number]);
    }

    function undoInput() {
        setInputNumberArray(inputNumberArray.slice(0, -1));
    }
    function userResult(answer) {
        const answerNumber = Number(answer.join(''))
    }


    return (
        <><section className="answerBoxContainer">
            <section className="answerBox">{inputNumberArray}</section></section>
            <section className="numberKeyboard">
                <button className="numberBtn" onClick={() => inputNumber(7)}>7</button>
                <button className="numberBtn" onClick={() => inputNumber(8)}>8</button>
                <button className="numberBtn" onClick={() => inputNumber(9)}>9</button>
                <button className="numberBtn" onClick={() => inputNumber(4)}>4</button>
                <button className="numberBtn" onClick={() => inputNumber(5)}>5</button>
                <button className="numberBtn" onClick={() => inputNumber(6)}>6</button>
                <button className="numberBtn" onClick={() => inputNumber(1)}>1</button>
                <button className="numberBtn" onClick={() => inputNumber(2)}>2</button>
                <button className="numberBtn" onClick={() => inputNumber(3)}>3</button>
                <button className="numberBtn" onClick={undoInput}> {'<<'}</button>
                <button className="numberBtn" onClick={() => inputNumber(0)}>0</button>
                <button className="numberBtn" onClick={() => userResult(inputNumberArray)}>{'>>'}</button>
            </section>
        </>
    )
}