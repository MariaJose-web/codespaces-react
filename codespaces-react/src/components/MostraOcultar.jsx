import { useState } from 'react'

function MostrarOcultar() {
    const [mostrar, setMostrar] = useState(false)
    return (
        <>
        <button onClick={() => setMostrar(!mostrar)}>{mostrar?"Ocultar":"Mostar"}</button>
        {mostrar && <p>React es una biblioteca para crear interfaces.</p>}
        </>
    )
}; 

export default MostrarOcultar; 