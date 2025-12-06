import React, { useEffect, useState} from 'react'
import axios from 'axios'

const Axios1 = () => {
  const [users, SetUsers] = useState([])
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/photos") // retraive data
      .then((response) => { SetUsers(response.data) }) //store data in state 
      .catch((error) => { console.log(error); })
  }, [])

  function handleDelete(id){
  axios.delete(`https://jsonplaceholder.typicode.com/photos/${id}`)  //delete data
  .then(() => {
    alert("deleted")
    SetUsers(users.filter((abc) => abc.id !== id))
  })
  .catch((error) => {
    console.log(error);
  })
  }
  return (

    <div>
      <ul>
        {users.map((ab) => (<li key={ab.id}> {ab.title} {""}
          <button onClick={() => {handleDelete(ab.id)}}>delete</button>
        </li>))}
      </ul>
    </div>
  )
}

export default Axios1
