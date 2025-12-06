import React, { useState } from 'react'

const TextChange = () => {
  const [name, setName] = useState("")

  return (
    <div>
      <h1>Welcome, {name}!</h1>
      <input type="text" onInput={(a) => { setName(a.target.value) }} />
    </div>
  )
}

export default TextChange
