import React,{useState} from 'react'

const Numberreducer = () => {
    const[count,setCount] = useState([])

    function handleIncrement(){
        setCount([...count,count.length]);
    };

     function handleDecrement(){
        if(count.length > 0){
            count.pop();
        
        setCount([...count]);
        }
    };
  return (
    <div>
        <h1>Numbers:</h1>
        <h1>{count}</h1>
      <button onClick={handleIncrement}>increment</button>
      <button onClick={handleDecrement}>decrement</button>
    </div>
  )
}

export default Numberreducer
