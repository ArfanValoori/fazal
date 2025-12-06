import React, {useReducer}from 'react'

function reducer(state,action){
    switch(action.type){
        case "increment" :
             return state+1
            
        case "decrement" :
             return state-1

        case "reset" :
             return 0
    }
}

const Counterreducer = () => {
    const [count,dispatch]=useReducer(reducer,0)
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() =>{dispatch({type:"increment"})}}>increment</button>
      <button onClick={()=>{dispatch({type:"decrement"})}}>decrement</button>
      <button onClick={()=>{dispatch({type:"reset"})}}>reset</button>
    </div>
  )
}

export default Counterreducer
