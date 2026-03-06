import { useState, useEffect } from "react";
import "./App.css";
import myuserdata from "./Myuserdata";
// import '../src/Css.css'
// import '../src/javasript'

function App() {
  const [user, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editCompany, setEditCompany] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");

  useEffect(() => {
    async function getUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }
        const apiUsers = await response.json();

        //Your custom users
        // const myUsers = [
        //   {
        //     id: 101,
        //     name: "Tushar Thorat",
        //     email: "tushar@gmail.com",
        //     company: { name: "My Startup" },
        //   },
        //   {
        //     id: 102,
        //     name: "Demo User",
        //     email: "demo@gmail.com",
        //     company: { name: "Frontend Developer" },
        //   },
        // ];

        //combine both

        setUsers((prevUsers) => [...myuserdata, ...apiUsers]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getUsers();
  }, []);

  const filteredUsers = user.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return <h2 className="loading">Loading...</h2>;
  }
  if (error) {
    return <h2 className="error">Error: {error}</h2>;
  }

  function deleteUsers(id) {
    const updatedUsers = user.filter((user) => user.id !== id);
    setUsers(updatedUsers);
  }

  function startEdit(user) {
    setEditingId(user.id);
    setEditName(user.name);
    setEditEmail(user.email);
    setEditCompany(user.company.name);
  }

  function updateUser(id) {
    const updatedUsers = user.map((user) =>
      user.id === id
        ? {
            ...user,
            name: editName,
            email: editEmail,
            company: { name: editCompany },
          }
        : user,
    );

    setUsers(updatedUsers);
    setEditingId(null);
  }

  function addUser() {
    if (!name || !email || !company) {
      alert("Please fill all fields");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: name,
      email: email,
      company: { name: company },
    };

    setUsers([newUser, ...user]);
    setName("");
    setEmail("");
    setCompany("");
  }

  return (
    <>
      <div className="container">
        <h1 className="text-white">User Dashboard</h1>
        <input
          type="text"
          className="search"
          placeholder="Search users... "
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="form">
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <button onClick={addUser}>
          Add User
          </button>
        </div>









        <div className="grid">
          {filteredUsers.map((user) => (
            <div key={user.id} className="card">
              <div className="avatar">{user.name.charAt(0)}</div>

              <div className="info">
                {editingId === user.id ? (
                  <>
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                    <input
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                    />
                    <input
                      value={editCompany}
                      onChange={(e) => setEditCompany(e.target.value)}
                    />
                    <button onClick={() => updateUser(user.id)}>Save</button>
                  </>
                ) : (
                  <>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                    <p>{user.company.name}</p>

                    <button
                      onClick={() => startEdit(user)}
                      className="edit-btn"
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteUsers(user.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
