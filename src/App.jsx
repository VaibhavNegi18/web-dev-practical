import { useState, useEffect } from "react";

function App() {
  const [liked, setLiked] = useState(false);

  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      
      <h2>Like Button</h2>
      <button onClick={() => setLiked(!liked)} style={{ fontSize: "30px" }}>
        {liked ? "❤️" : "🤍"}
      </button>

      <h2>Users List</h2>
      {users.map((user) => (
        <div key={user.id}>
          <p><b>{user.name}</b></p>
          <p>{user.website}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;