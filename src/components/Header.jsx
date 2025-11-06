import "../App.css"
import Navbar from "./Navbar"
import logo from "../assets/Logo.png"
const Header = () => {
  return (
    <div className="App">
      <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
        <img id="logo" src={logo} alt="" />
      </div>
      <Navbar/>
    </div>
  )
}

export default Header
