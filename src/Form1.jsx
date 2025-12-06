import React from 'react'
import { useState } from 'react'

const Form1 = () => {
 const [name, setName] = useState("")
 
   return (
     <div>
       <h1>Welcome, {name}!</h1>
       <input type="text" onChange={(a) => { setName(a.target.value) }} />
       <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>

     </div>
   )
 }


export default Form1
