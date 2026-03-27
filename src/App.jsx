import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API = import.meta.env.VITE_API_URL;

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API}/api/users`);
      if (!res.ok) throw new Error();

      const data = await res.json();
      setUsers(data);
    } catch (err) {
      toast.error("Failed to fetch users ❌");
    } finally {
      setLoading(false);
    }
  };

  const addUser = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      return toast.warning("All fields are required ⚠️");
    }

    try {
      setSubmitting(true);

      const res = await fetch(`${API}/api/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error();

      toast.success("User added successfully 🎉");

      setForm({ name: "", email: "" });
      fetchUsers();
    } catch (err) {
      toast.error("Failed to create user ❌");
    } finally {
      setSubmitting(false);
    }
  };

  const deleteUser = async (id) => {
    try {
      const res = await fetch(`${API}/api/users/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error();

      toast.success("User deleted 🗑️");
      fetchUsers();
    } catch (err) {
      toast.error("Failed to delete user ❌");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="w-full max-w-xl bg-white shadow-xl rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          MERN User Manager
        </h1>

        {/* Form */}
        <form onSubmit={addUser} className="space-y-3 mb-6">
          <input
            type="text"
            placeholder="Enter name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="email"
            placeholder="Enter email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg transition disabled:opacity-50"
          >
            {submitting ? "Adding..." : "Add User"}
          </button>
        </form>

        {/* Users */}
        {loading ? (
          <p className="text-center text-gray-500">Loading users...</p>
        ) : users.length === 0 ? (
          <p className="text-center text-gray-500">No users found</p>
        ) : (
          <ul className="space-y-2">
            {users.map((u) => (
              <li
                key={u._id}
                className="flex justify-between items-center bg-gray-50 p-3 rounded-lg shadow-sm"
              >
                <div>
                  <p className="font-semibold text-gray-800">{u.name}</p>
                  <p className="text-sm text-gray-500">{u.email}</p>
                </div>

                <button
                  onClick={() => deleteUser(u._id)}
                  className="bg-red-500 hover:bg-red-600 cursor-pointer text-white px-3 py-1 rounded-lg text-sm"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
