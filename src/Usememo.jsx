import React, { useState } from 'react'
import { useMemo } from 'react'

const Usememo = () => {
    const [count1,setCount1] = useState(0)
    const [count2,setCount2] = useState(0)

    const incrementCount1 = () => {
        setCount1(count1+1)
    }
       const incrementCount2 = () => {
        setCount2(count2+1)
    }
    // function EvenorOdd () {
    //     let i = 0;
    //     while(i < 200000000) i++;
    //     return count1 % 2 === 0
    // }
    const EvenorOdd = useMemo(() => {
      let i = 0;
       while(i < 2000000000) i++;
     return count1 % 2 === 0  
    },[count1])
    



  return (
    <div>
      <button onClick={incrementCount1}>counter 1 : {count1}</button>
      <span>{EvenorOdd?"even" : "odd"}</span>
      <br/><br/>
      <button onClick={incrementCount2}>counter 2 : {count2}</button>
    </div>
  )
}

export default Usememo
