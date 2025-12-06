import React from 'react'
import { useState } from 'react'

const Likebutton = () => {
   
    const [like,SetLike] = useState("LIKED")
     function change(){
        if(like === "LIKED"){
        SetLike("UNLIKED")
        }
        else{
            SetLike("LIKED")
        }
     }
    
  return (
    <div>
      {like}<br/>
      <button onClick={change}>{like}</button>
    </div>
  )
}

export default Likebutton
