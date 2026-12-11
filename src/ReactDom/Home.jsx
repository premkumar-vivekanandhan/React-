
import { Link, Navigate } from 'react-router-dom'; 
import { useNavigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
function Home(){
    const navigate=useNavigate();
    return(
        <>
        <h2>Home Page</h2>
        <button onClick={()=>navigate('/About')}>Go To About Page</button>
       
        <br></br>
        <br></br>

        <button onClick={()=>navigate('/Contect')}>Go To Contect page</button>

        </>
    )
}
export default  Home;