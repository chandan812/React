import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import { ThemeProvider } from "./ThemeContext";

function App(){
  return (
    <ThemeProvider>
    <BrowserRouter>
    <nav style={{textAlign:'center',padding:'10px',backgroundColor:'#333'}}>
    <Link to='/' style={{color:'white',margin:'10px'}}>Home</Link>
    <Link to='/about' style={{color:'white',margin:'10px'}}>About</Link>
    <Link to='/contact' style={{color:'white',margin:'10px'}}>Contact</Link>
    </nav>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path ='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      <Route path="*" element={<div><h1>Error 404 Page not found</h1></div>}/>

    </Routes>
    </BrowserRouter>
    </ThemeProvider>
  )
}
export default App;