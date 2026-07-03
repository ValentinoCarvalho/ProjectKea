import "./HeaderNavInGame.css"

import { useState, useEffect } from 'react';

export const HeaderNavInGame = () => {

    let [timer, setTimer] = useState(0)



    return (
        <nav className="headerNavInGame">
            <button className="returnBtn">{'<<'}</button>
            <p className="textNav">06/30</p>
            <p className="textNav">00:30s</p>
        </nav>
    )
}