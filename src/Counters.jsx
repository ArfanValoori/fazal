import React, { useEffect ,useState} from 'react'

function Counters()  {
    const [count,setCount] = useState(0);
    //useEffects runs every time 'count' changes
    useEffect(()=>{
        document.title = `Count:${count}`; //updates page title 
    },[count]); // dependency array - runs when count changes
  return (
    <div style={{textAlign:"center",marginTop:"50px"}}>
        <h2>Counter Example With useEffect</h2>
        <h3>Count: {count}</h3>
        <button onClick={()=> setCount(count + 1)}>Increment</button>{""}
        <button onClick={()=> setCount(count - 1)}>Decrement</button>{""}
        <button onClick={()=> setCount(0)}>Reset</button>{""}

      
    </div>
  )
}

export default Counters
