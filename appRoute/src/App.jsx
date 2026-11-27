import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Components/Login";
import Menu from "./Components/Menu";
import LoginFailed from "./Components/Loginfailed";

export default function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/menu/*" element={<Menu />} />
                <Route path="/login-failed" element={<LoginFailed />} />

            </Routes>

        </BrowserRouter>
    );
}



// import About from "./Components/About";
// import Home from "./Components/Home";
// import Contact from "./Components/contact";
// import {BrowserRouter,Routes,Route} from 'react-router-dom';
// import Login from "./Components/Login";
// export default function App(){
//   return(
//     <>
//     <Login/>
//     </>
//     // <BrowserRouter>
//     // <nav>
//     // ||<a href='/'>Home</a>||
//     // <a href='/about'>About</a>||
//     // <a href='/contact'>Contact</a>||
//     // </nav>
//     // <Routes>
   
//     //  <Route path="/" element={<Home/>}/>
//     //   <Route path="/About" element={<About/>}/>
//     //    <Route path="/Contact" element={<Contact/>}/>

//     // </Routes>
//     // </BrowserRouter>
//   );
// }