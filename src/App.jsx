import "./App.css"

import Navbar from "./components/Navbar"
import Main from "./components/Main"
import Section from "./components/Section2"
import Aside from "./components/Aside"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="container">
      <Navbar />
      <Main />
      <Section />

      <div className="content">
        
        <Aside />
      </div>

      <Footer />
    </div>
  )
}

export default App