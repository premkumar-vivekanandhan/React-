


function Employee(props){
    return(
        <>
        <h1>{props.peyar}</h1>
        <h1>{props.vayathu}</h1>
        <h1>{props.role}</h1>

          </>
    )
}

function Card(props){
return(
        <div>{props.children}</div>
)
}
      
export default Employee;