import React, { useCallback, useState } from 'react'
import Title from './Title'
import Count from './Count'
import Button from './Button'

const Parents = () => {
    const [count1,setCount1]=useState(0)
    const [count2,setCount2]=useState(10)
     const [count3,setCount3]=useState(50)
     const [count4,setCount4]=useState(0)


    const incrementCount1 = useCallback(() => {
        setCount1(count1 + 1)
    },[count1])
     const incrementCount2 = useCallback(() => {
        setCount2(count2 + 1)
    },[count2])
     const decrementCount3 = useCallback(() => {
        setCount3(count3 - 1)
    },[count3])

 const decrementCount4 = useCallback(() => {
        setCount4(count4 - 2)
    },[count4])

  return (
    <div>
      <Title/> <br/>
      <Count count={count1} text="Counter1"/>
      <Button handleClick = {incrementCount1}>incrementCount-1</Button><br/>

       <Count count={count2} text="Counter2"/>
      <Button handleClick = {incrementCount2}>incrementCount-2</Button><br/>

     
       <Count count={count3} text="Counter3"/>
      <Button handleClick = {decrementCount3}>decrementCount-3</Button><br/>

       <Count count={count4} text="Counter4"/>
      <Button handleClick = {decrementCount4}>decrementCount-4</Button><br/>


    </div>
  )
}

export default React.memo (Parents)
