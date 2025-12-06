import React, {useState} from 'react'

const Counter = () => {
    const [count,setCount] = useState(0)
    const [react,setReact] = useState("WELCOME TO REACT!")
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>{setCount(count+1)}} >increment</button>
      <button onClick={()=>{setCount(count-1)}} >Decrement</button>

      <h1>{react}</h1>
      <button onClick={()=>{setReact("YOU CLICKED THE BUTTON!")}}>CLICK ME</button>

    </div>
  )
}

export default Counter
