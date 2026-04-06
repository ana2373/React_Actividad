// Importamos React para usar JSX
import React from 'react'
// Importamos los estilos CSS para este componente
import "./Style.css";

// Definimos el componente Footer como una función flecha
const Footer = () => {
  // Retornamos el JSX que representa el pie de página
  return (
    // Elemento footer para el pie de página
    <footer>
        {/* Texto de copyright */}
        <p>© 2026 mi sitio web </p>
    </footer>
  )
}

// Exportamos el componente para usarlo en otros archivos
export default Footer
