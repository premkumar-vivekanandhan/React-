
// import  Employee from './Component/props'
// import Card from './Component/props'
// import { useState } from 'react';
// import Usestate from './Component/Usestate'
// import Useeffect from './Component/Useeffect'
// import {BrowserRouter,Routes,Route} from 'react-router-dom';
// import Home from './ReactDom/Home'
// import About from './ReactDom/About';
// import Contect from './ReactDom/Contect';
// import Mainpage from './Mainpage';
import { Axios } from 'axios';
import UserList from './Apicalling/UserList'
import { useState,useEffect } from 'react';

function App(){
    return(
        <>

    {/* <Usestate></Usestate> */}
    {/* <Useeffect></Useeffect> */}
    {/* <BrowserRouter>
    <Routes>
        <Route path='/' element={<Mainpage />}>
        <Route index element={<Home/>}></Route>
        <Route path='About' element={<About></About>}></Route>
        <Route  path='Contect' element={<Contect></Contect>}></Route>
        </Route>
        </Routes></BrowserRouter> */}

<Axios />



</>

  )
}
export default App;
