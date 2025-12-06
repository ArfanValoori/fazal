import React, { useMemo, useState } from 'react'

const Usememofilter = () => {
    const [search,setSearch] = useState("")
    const [count,setCount] = useState(0);
    const users = ["megha","rahul","fazal","murshid","afthab","prajith","razeen","anu","kiran"];

    //useMemo used to avoid recalculating filtered list on every render
    const filteredUsers = useMemo(() => {
        return users.filter((user) =>
        user.toLowerCase().includes(search.toLowerCase())
    );
    },[search]);
  return (
    <div style = {{padding :"20px"}}>
      <h2>useMemo filter example</h2>
      <input type="text" placeholder='search user......' value={search} onChange={(e) => setSearch(e.target.value)}/>

      <ul>
        {filteredUsers.map((user,index)=>{
          <li key={index}>{user}</li>
        })}
      </ul>
      
      <p>count:{count}</p>
      <button onClick={()=> setCount(count+1)}>increment count</button>
    </div>
  );
}

export default Usememofilter
