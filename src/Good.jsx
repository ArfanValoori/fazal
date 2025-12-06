import React from 'react'
import {useContext} from 'react'
import { myContext } from './App'

const Good = () => {
    const {color,setColor} = useContext(myContext)
     function changeColor(){
        setColor("green")
     }
  return (
    <div>
      Good {color}
      <button onClick={changeColor}>change color</button>
    </div>
  )
}

export default Good
