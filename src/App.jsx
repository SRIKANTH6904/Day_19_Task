import { Route, Routes } from "react-router-dom"
import About from "./Components/About"
import Home from "./Components/Home"
import Login from "./Components/Login"
import NavBar from "./Components/NavBar"

const App = () => {
  return (
    <>
    {/* <NavBar/> */}

    <Routes>
      <Route path="/" element = {<Login/>}/>
      <Route path="/Home" element = {<Home/>}/>
      <Route path="/aboutpage" element = {<About/>}/>
     
    </Routes>
    </>
  )
}

export default App