import React from 'react'

const Child = (props) => {
  return (
    <div>
      <h1>{props.name}</h1>
      <h5>{props.age}</h5>
    </div>
  )
}

export default Child
