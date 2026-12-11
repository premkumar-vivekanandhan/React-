import { useState } from "react";

function Usestate(){
    const [name,setname]=useState("");
    const [studentname,setstudentname]=useState("")
    const [age,setage]=useState(0);
    const [price,setprice]=useState(50)
    const [costprice,setcostprice]=useState(0)
    const [thevar,setthevar]=useState("")
    const [kamalthevar,setkamalthevar]=useState("")
    const [kaaki,setkaaki]=useState("")
    const [skkaaki,setskkaaki]=useState("")
    const [paayum,setpaayum]=useState("")
    const [vishalpaayum,setvishalpaayum]=useState("")
    const [Vettaiyaadu,setVettaiyaadu]=useState("")
    const [kamalVettaiyaadu,setkamalVettaiyaadu]=useState("")
    const [thiruda,setthiruda]=useState("")
    const [dhanushthiruda,setdhanushthiruda]=useState("")



    function handleSubmit(){
        setstudentname(name)
        setcostprice(price)
        setkamalthevar(thevar)
        setskkaaki(kaaki)
        setvishalpaayum(paayum)
        setkamalVettaiyaadu(Vettaiyaadu)
        setdhanushthiruda(thiruda)
    }
    return(
        <>
        <div>
        <input onChange={(e)=>setname(e.target.value)} type="text" placeholder="enter your name"></input>
        <br/><br/>
        <button onClick={handleSubmit}>Submit</button>
        <p>{studentname}</p>
        </div>
        <h2>Counter App</h2>

        <button onClick={()=>setage(age+1)}>Increase</button>
                <button onClick={()=>setage(age-1)}>Decreament</button>
        <p>{age}</p>
        <button onClick={()=>setprice(price+5)}>Increase Price</button>
        <button onClick={()=>setprice(price-5)}>Decrease Price</button>
        <p>{price}</p>
                <button onClick={()=>setcostprice(price)}>Set Price</button>
                <p>{costprice}</p>

                <h1>Games</h1>
                <h3>1.Thevar{kamalthevar}</h3>
                <input onChange={(e)=>setthevar(e.target.value)} type="text" placeholder="enter next movie word"></input>
                <button onClick={handleSubmit}>Submit</button>
                 <h3>2.Kaaki{skkaaki}</h3>
                <input onChange={(e)=>setkaaki(e.target.value)} type="text" placeholder="enter next movie word"></input>
                 <button onClick={handleSubmit}>Submit</button>
                 <h3>3.Paayum{vishalpaayum}</h3>
                <input onChange={(e)=>setpaayum(e.target.value)} type="text" placeholder="enter next movie word"></input>
                 <button onClick={handleSubmit}>Submit</button>
                 <h3>4.Vettaiyaadu{kamalVettaiyaadu}</h3>
                <input onChange={(e)=>setVettaiyaadu(e.target.value)} type="text" placeholder="enter next movie word"></input>
                <button onClick={handleSubmit}>Submit</button>
                 <h3>5.Thiruda{dhanushthiruda}</h3>
                <input onChange={(e)=>setthiruda(e.target.value)} type="text" placeholder="enter next movie word"></input>
                <button onClick={handleSubmit}>Submit</button>





        </>
    )

}
export default Usestate;