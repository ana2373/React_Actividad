// Importamos React para usar JSX
import React from 'react'
// Importamos los estilos CSS para este componente
import "./Style.css";

// Definimos el componente Aside como una función flecha
const Aside = () => {
  // Retornamos el JSX que representa la barra lateral
  return (
    // Elemento aside para la barra lateral
    <aside>
        {/* Texto de la barra lateral */}
        <p>Barra Lateral</p>
    </aside>
  )
}

// Exportamos el componente para usarlo en otros archivos
export default Aside
