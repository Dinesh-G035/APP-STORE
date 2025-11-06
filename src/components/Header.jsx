import "../App.css"
import Navbar from "./Navbar"

const Header = () => {
  return (
    <div className="App">
      <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
        <img id="logo" src="/src/assets/Logo.png" alt="" />
      </div>
      <Navbar/>
    </div>
  )
}

export default Header
