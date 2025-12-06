import React from 'react'
import { Link } from 'react-router-dom'

const Register1 = () => {
  return (
    <div>
        <h1>Sign up</h1>
      <input type="text" id="" name="" placeholder='Enter name'/><br/>
       <input type="text" id="" name="" placeholder='Enter Enter Password'/>
       <p>Click here to <Link to="/login now">Login Now</Link></p>
    </div>
  )
}

export default Register1
