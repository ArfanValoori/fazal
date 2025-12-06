import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AxiosPost = () => {
  const [user, setUser] = useState([]);
  const [username, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUser(response.data)
      })
      .catch((error) => {
        console.log(error)
      })
  }, []);

  const handleAdd = () => {
    if (username.trim() === "" || email.trim() === "") {
      alert("Please enter name and email");
      return;
    }

    const newUser = { username, email };

    axios.post("https://jsonplaceholder.typicode.com/users", newUser)
      .then((response) => {
        alert("user added successfully!");
        setUser([...user, response.data]);
        setName("");
        setEmail("");
      })
      .catch((error) => console.log(error));
  };

  // FIX: delete function outside
  const handleDelete = (id) => {
    axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(() => {
        alert("deleted");
        setUser(user.filter((ab) => ab.id !== id));
      })
      .catch((error) => console.log(error));
  };

  return (
    <div>
      <h1>USERS</h1>

      <div>
        <input
          type="text"
          placeholder="enter name"
          value={username}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleAdd}>Add</button>
      </div>

      <ul>
        {user.map((ab) => (
          <li key={ab.id}>
            {ab.username} {ab.email}{" "}
            <button onClick={() => handleDelete(ab.id)}>delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AxiosPost;
