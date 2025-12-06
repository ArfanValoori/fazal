import React, { useEffect ,useState} from 'react'

const Fetching = () => {
    const [users,setUsers] = useState([])
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then((data) => setUsers(data))
    },[])
  return (
    <div>
      <ul>
        {users.map((a)=> <li>{a.name} - {a.username} -- {a.email}</li>)}
      </ul>
    </div>
  )
}

export default Fetching
