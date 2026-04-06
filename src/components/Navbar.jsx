// Importamos React para usar JSX
import React from 'react'
// Importamos los estilos CSS para este componente
import "./Style.css";

// Definimos el componente Navbar como una función flecha
const Navbar = () => {
  // Retornamos el JSX que representa la barra de navegación
  return (
    // Elemento nav con clase CSS 'navbar'
    <nav className='navbar'>
        {/* Título de la barra de navegación */}
        <h2>tabla de navegacion</h2>

        {/* Lista de enlaces de navegación */}
        <ul>
            <li>Inicio</li>
            <li>Acerca de</li>
            <li>contacto</li>
        </ul>

    </nav>
  )
}

// Exportamos el componente para usarlo en otros archivos
export default Navbar
