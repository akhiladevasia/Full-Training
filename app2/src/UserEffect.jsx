import { useState, useEffect } from 'react';
export default function UserEffect() {
const [count, setCount] = useState(0);
useEffect(() => {
console.log("useEffect ran on every render"); 
}, [count]); 
return (
<div>
    <h1>UseEffect</h1>
<h3>Count: {count}</h3>
<button onClick={() => setCount(count + 1)}>Increment</button>
</div>
);
}
