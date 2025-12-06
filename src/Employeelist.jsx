import React from 'react'

const Employeelist = () => {
    const employee = [
        { id:1,name:"fazal",position:"Manager"},
        { id:1,name:"afthab",position:"grooming"},
        { id:1,name:"raseeh",position:"developer"},
        { id:1,name:"murshid",position:"HR"},
    ]
  return (
    <div>
        <ul>
      {employee.map((a) => 
        <li key={a.id}>{a.name} {a.position}</li>
        )}
        </ul>
    </div>
  )
}

export default Employeelist
