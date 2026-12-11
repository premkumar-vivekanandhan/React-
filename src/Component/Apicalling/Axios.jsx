import { useState,useEffect } from "react";

function UserList(){
    const [users,setusers]=useState([]);
    useEffect(()=>{
        UserList.get("https://jsonplaceholder.typicode.com/users")
        .then((response)=>{
            setusers(response.data)
        })
        .catch((error)=>{
            console.log("error");
        })

    }, []);

    return(
        <>
        <h1>User Details</h1>
        {users.map(()=>(
            <h3 key={users.id}>{users.name}</h3>
        ))}

        </>
    )
}
export default UserList;