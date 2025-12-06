import { Axios } from 'axios'
import React, { useEffect ,useState } from 'react'
import axios from 'axios'


const Axios2 = () => {
    const [users, SetUsers] = useState([])
    useEffect(() =>{
    axios.get("https://jsonplaceholder.typicode.com/users")
     .then((response) => { SetUsers(response.data) })
      .catch((error) => { console.log(error); })
    }, [])
    
  function handleDelete(id){
  axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)  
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
        {users.map((ab) => (<li key={ab.id}>{ab.username} {ab.email} {""}
          <button onClick={() => {handleDelete(ab.id)}}>delete</button>
        </li>))}
      </ul>
    </div>
  )
}

export default Axios2
