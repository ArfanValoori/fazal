import React,{useEffect, useState}from 'react'

const Feching1 = () => {
    const [comments,setComments] = useState([])
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/comments')
      .then(response => response.json())
      .then((data) => setComments(data))
    },[])
  return (
    <div>
      <ul>
        {comments.map((a)=> <li>{a.id} - {a.name}</li>)}
      </ul>
    </div>
  )
}

export default Feching1
