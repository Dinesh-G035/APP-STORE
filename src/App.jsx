import "./App.css"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from "./pages/Home"
import About from "./pages/About"
import Login from "./pages/Login"
import Games from "./components/categorylist/Games"
import Learnings from "./components/categorylist/Learnings"
import Movies from "./components/categorylist/Movies"
import Songs from "./components/categorylist/Songs"
import Fitness from "./components/categorylist/Fitness"

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/category/games' element={<Games/>}/>
        <Route path='/category/learnings' element={<Learnings/>}/>
        <Route path='/category/movies' element={<Movies/>}/>
        <Route path='/category/songs' element={<Songs/>}/>
        <Route path='/category/fitness' element={<Fitness/>}/>
      </Routes>
    </Router>
  )
}

export default App
