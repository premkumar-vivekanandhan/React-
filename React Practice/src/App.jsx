import { BrowserRouter,Routes,Route,Link } from "react-router-dom";
import { Link } from "react-router-dom";

import Home from './ReactDom/Home';
import About from './ReactDom/About';
import Contect from "./ReactDom/Contect";

function App(){
    return(
        <>
       <BrowserRouter>
       <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contect" element={<Contect />}></Route>
        <Route path="/logout" element={<LogOut />}></Route>
       </Routes>
       </BrowserRouter>
        </>
    )
}
export default App;
