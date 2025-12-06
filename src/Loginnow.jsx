import React from 'react'
import { Link } from 'react-router-dom'

const Loginnow = () => {
  return (
    <div>
        <h1>Login now</h1>
      <input type="text" id="" name="" placeholder='Enter name'/><br/>
       <input type="text" id="" name="" placeholder='Enter Enter Password'/>
       <p>Already account <Link to="/">Login Now</Link> </p>
    </div>
  )
}

export default Loginnow
