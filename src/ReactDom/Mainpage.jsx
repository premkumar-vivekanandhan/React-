import {Link,Outlet } from "react-router-dom";

function Mainpage(){
    return(
        <>
        <h1>My Website!!</h1>
        <Link to="/">Home</Link>{" "}
        <Link to="/About">About</Link>{" "}
        <Link to="/Contect">Contect</Link>
        <hr>
        </hr>
        <Outlet></Outlet>
        </>
    )
}
export default Mainpage;