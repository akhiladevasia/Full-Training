import { useState } from "react";
import Calculator from "./Calculator";
import UserEffect from "./UserEffect";
import AppContext from "./AppContext";
export default function App() {
  const [name,setName] = useState("Aman");
  const [count,setCount] = useState(0);
  return(
    <>
    <div>
    Enter Name : <input style={{color: "red"}} type="text" onChange={(e)=> setName(e.target.value)} /> <br/>
    <h1>Hello ,{name}!</h1>
    <p>Counter :{count}</p>
    <button onClick={()=>setCount(count+1)}>Increment</button>
    <button onClick={()=>setCount(count-1)}>Decrement</button>
</div>
<Calculator/>
<UserEffect/>
<AppContext/>
    </>
    
  );
}