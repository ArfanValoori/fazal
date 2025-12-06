import React, { useMemo, useState } from 'react'

const Usememo1 = () => {
    const [number,setNumber] = useState(0);
     const [theme,setTheme] = useState(false);

     //usememo with arrow function
     const double = useMemo(() => {
        console.log("calculating...")
        return number * 2;
     },[number])
     const themestyle = {
        backgroundColor:theme ? "black" : "white",
        color:theme ? "white" : "black",
        padding :"20px",
     };
  return (
  
     <div style = {themestyle}>
        <h2>useMemo demo</h2>
        <p>Number : {number}</p>
        <p> double : {double}</p>

        <button onClick={() => setNumber(number + 1)}>increase number</button>
        <button onClick={() => setTheme(!theme)}>change theme</button>
    </div>
  )
}

export default Usememo1
