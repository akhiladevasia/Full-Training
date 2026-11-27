import { useState } from "react";

export default function Calculator(){
    const[num1,setNum1]=useState(0);
    const[num2,setNum2]=useState(0);
    const[result,setResult]=useState(0);
    return(
    <>
    <div>
     First Number: <input style={{color: "red"}} type="text" onChange={(e)=> setNum1(parseInt(e.target.value))} /> <br/>
    
    Second Number: <input style={{color: "red"}} type="text" onChange={(e)=> setNum2(parseInt(e.target.value))} /> <br/>
    <button onClick={()=>setResult(num1 + num2)}>Add</button>   
    <button onClick={()=>setResult(num1 - num2)}>Sub</button>
    <button onClick={()=>setResult(num1 * num2)}>Mul</button>
    <button onClick={()=>setResult(num1 / num2)}>Div</button>
    <button onClick={()=>setResult(0)}>Clear</button>

    <p>Result: {result} </p>
   
</div>
    </>
    );
}