import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import toast from "react-hot-toast";
import Spinner from "../components/Spinner";

export default function Todo() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false); // loading fetch todos
  const [adding, setAdding] = useState(false); // loading add todo

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = await API.get("/todos");
      setTodos(res.data);
    } catch {
      toast.error("Gagal memuat todo ❌");
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setAdding(true);
    try {
      const res = await API.post("/todos", { text });
      setTodos([...todos, res.data]);
      setText("");
      toast.success("Todo berhasil ditambahkan ✅");
    } catch {
      toast.error("Gagal menambahkan todo ❌");
    } finally {
      setAdding(false);
    }
  };

  const toggleTodo = async (id, completed) => {
    try {
      const res = await API.patch(`/todos/${id}`, { completed: !completed });
      setTodos(todos.map((t) => (t._id === id ? res.data : t)));
      toast.success("Status todo diperbarui 🔄");
    } catch {
      toast.error("Gagal update todo ❌");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await API.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t._id !== id));
      toast.success("Todo dihapus 🗑️");
    } catch {
      toast.error("Gagal menghapus todo ❌");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">My To-Do List</h1>
          <button
            onClick={() => {
              logout();
              toast("Logout berhasil 👋", { icon: "👋" });
              navigate("/");
            }}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        <form onSubmit={addTodo} className="flex mb-4">
          <input
            type="text"
            placeholder="Tambahkan todo..."
            className="flex-1 border p-2 rounded-l"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            type="submit"
            disabled={adding}
            className={`px-4 rounded-r text-white ${
              adding
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {adding ? <Spinner /> : "+"}
          </button>
        </form>

        {loading ? (
          <div className="py-6">
            <Spinner />
          </div>
        ) : (
          <ul>
            {todos.map((todo) => (
              <li
                key={todo._id}
                className="flex justify-between items-center border-b py-2"
              >
                <span
                  className={`cursor-pointer ${
                    todo.completed ? "line-through text-gray-500" : ""
                  }`}
                  onClick={() => toggleTodo(todo._id, todo.completed)}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Hapus
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
