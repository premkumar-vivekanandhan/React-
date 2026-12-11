import { useState } from "react";

function Usestate(){
    const [name,setname]=useState("prem");
    const [age,setage]=useState("21");
    const [course,setcourse]=useState("full stack")
    const [empname,setempname]=useState("prem");
    const [salary,setselery]=useState("15000");
    const [department,setdepartment]=useState("IT");
    const [experience,setexperience]=useState("1");
    const [button,setbutton]=useState("hello")
    return(
        <>
         <h2>name:{name}</h2>
        <h2>age:{age}</h2>
        <h2>course:{course}</h2>
        <h1>employee_name:{empname}</h1>
        <h1>salary:{salary}</h1>
        <h1>department:{department}</h1>
        <h1>experience:{experience}</h1>
        <h4>{button}</h4>
        <button onClick={()=>setbutton("welcome")}>Click me</button>
        </>

    )
}
export default Usestate;