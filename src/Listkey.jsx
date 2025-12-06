import React from 'react'

const Listkey = () => {
    const items = [
        { id: 1, name:"Apple"},
        { id: 2, name:"Banana"},
        { id: 3, name:"Orange"},
    ]
  return (
    <div>
      {items.map((a) => 
    <li key={a.id}>{a.name}</li>
    )}
    </div>
  )
}

export default Listkey
