import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import Spinner from "../components/Spinner";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); // state loading

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // mulai loading
    try {
      await login(email, password);
      toast.success("Login berhasil 🎉");
      navigate("/todo");
    } catch {
      toast.error("Email atau password salah ❌");
    } finally {
      setLoading(false); // selesai loading
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-80"
      >
        <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full text-white p-2 rounded ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {loading ? <Spinner /> : "Login"}
        </button>

        <p
          className="mt-3 text-sm text-center text-blue-500 cursor-pointer"
          onClick={() => navigate("/register")}
        >
          Belum punya akun? Register
        </p>
      </form>
    </div>
  );
}
