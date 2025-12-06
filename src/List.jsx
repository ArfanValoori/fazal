import React from 'react'

const List = () => {
 let numbers = [1,2,3,4,5,6]
//  let listItems = numbers.map((a) => <li>{a}</li>)
  return (
    <div>
        <ul>
            {numbers.map((a)=><li>{a}</li>)}
        </ul>
      
    </div>
  )
}

export default List
