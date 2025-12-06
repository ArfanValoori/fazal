import React,{ useReducer } from "react"

function reducer(state,action){
    switch(action.type){
        case "changecolor" :
            return "green"
    }
}

const Changecolorreducer = () => {
    const [color,dispatch] =useReducer(reducer,"red")
  return (
    <div>
      <h1>{color}</h1>
      <button onClick={()=>dispatch({type:"changecolor"})}>change color</button>
    </div>
  )
}


export default Changecolorreducer
