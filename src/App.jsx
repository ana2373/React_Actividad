// Importamos los estilos CSS para la aplicación
import "./App.css"

// Importamos los componentes que usaremos en la aplicación
import Navbar from "./components/Navbar"
import Main from "./components/Main"
import Section2 from "./components/Section2"
import Aside from "./components/Aside"
import Footer from "./components/Footer"

// Definimos el componente principal App
function App() {
  // Retornamos el JSX que representa toda la aplicación
  return (
    // Contenedor principal de la aplicación
    <div className="container">
      {/* Barra de navegación */}
      <Navbar />
      {/* Sección principal con el mensaje de bienvenida */}
      <Main />

      {/* Contenido de la página */}
      <div className="content">
        {/* Sección principal con texto */}
        <div className="main">
          <Section2 />
        </div>

        {/* Barra lateral */}
        <Aside />
      </div>

      {/* Pie de página */}
      <Footer />
    </div>
  )
}

// Exportamos el componente App para usarlo en main.jsx
export default App