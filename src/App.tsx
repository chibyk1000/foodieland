import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Mail from "./components/Mail"
import Navbar from "./components/Navbar"
import Pagination from "./components/Pagination"
import Recipes from "./components/Recipes"


const App = () => {
  return (
    <div>
    <Navbar/>
      <Hero />
      <Recipes />
      <Pagination />
      <Mail />
      <Footer/>
    </div>
  )
}

export default App