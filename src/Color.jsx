import React, {useState} from 'react'

const Color = () => {
    const [color,setColor] = useState("green")
    function changeColor(){
        setColor("red")
    }
    const [name,setName] = useState("fazal")
    // function changeName(){
    // setName("fazal pookie")
    // }

   
  return (
    <div>
      <span>{color}</span>
      <button onClick={changeColor}>change color</button><br></br>

      <span>{name}</span>
      {/* <button onClick={changeName}>full name</button> */}
      <button onClick={()=> {setName("fazal pookie") }}>full name</button>


     
    </div>

  )
}

export default Color
