import React from 'react'

const Title = () => {
    console.log("Title rendering");
    
  return (
    <div>
      <h1>
        Counter
      </h1>
    </div>
  )
}

export default React.memo(Title)
