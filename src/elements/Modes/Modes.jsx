import { ModeCard } from "../ModeCard/ModeCard"

export const Modes = () => {
    const modes = [
        { name: "Soma", level: 0, content:"+" },
        { name: "Subtração", level: 0, content:"-" },
        { name: "Mix - Soma e Subtração", level: 0, content:"Mix" },
        { name: "Multiplicação", level: 0, content:"X" },
        { name: "Frações", level: 0, content:"÷" },
        { name: "Divisão", level: 0, content:"÷" },
        { name: "Mix - Multiplicação e Divisão", level: 0, content:"Mix" },
        { name: "Super Mix", level: 0, content:"S" },
        { name: "Porcentagem", level: 0, content:"%" },
        { name: "Geometria Plana", level: 0, content:"^2" },
        { name: "Geometria Espacial", level: 0, content:"^3" },
        { name: "Geometria Analítica", level: 0, content:"->" },
        { name: "Potenciação e Radiciação", level: 0, content:"" },
        { name: "Equação do 1º Grau", level: 0, content:"Equ" },
        { name: "Equação do 2º Grau", level: 0 , content:"Equ"},
        { name: "Sistema de Equações", level: 0, content:"+" },
        { name: "Inequações", level: 0 , content:"+"},
        { name: "Expressões Algébricas", level: 0 , content:"a=b"},
    ]
    return (
        modes.map(mode => {
            return (
                <>
                    <ModeCard mode={mode.name} level={`Nível ${mode.level}`} content={mode.content} />
                </>
            )
        }))

}