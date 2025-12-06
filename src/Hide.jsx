import React, {useState} from 'react'

const Hide = () => {
  const [label,setLabel] = useState("Hide text")
  const [message,setMessage] = useState("HELLO REACT LEARNERS!")

  function change(){
    if(message === ""){
      setMessage("HELLO REACT LEARNERS!")
      setLabel("Hide Text")
    }else{
      setMessage("")
      setLabel("Show text")
    }
  }
  return (
    <div>
      {message}<br/>
      <button onClick={change}>{label}</button>
    </div>
  )
}

export default Hide
