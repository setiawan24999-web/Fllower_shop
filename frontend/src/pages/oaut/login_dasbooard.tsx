import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/kodecontoh";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // SOLUSI 422: Gunakan URLSearchParams (Form Data)
    const loginPayload = new URLSearchParams();
    loginPayload.append("username", email); // Key harus 'username' untuk OAuth2 FastAPI
    loginPayload.append("password", password);

    try {
      // Endpoint login Anda adalah POST /user/login
      const res = await api.post("/user/login", loginPayload, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" }
      });

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("user_id", res.data.user_id);
      localStorage.setItem("role", res.data.role);

      alert("Login Berhasil!");
      window.location.href = "/"; // Gunakan ini agar navbar ter-refresh
    } catch (err: any) {
      alert("Login Gagal! Email atau Password salah.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="p-8 bg-white shadow-md rounded-2xl w-96 border border-blue-100">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Login User</h2>
        <input 
          type="email" placeholder="Email" required
          className="w-full p-2 border mb-4 rounded-lg outline-none focus:border-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password" placeholder="Password" required
          className="w-full p-2 border mb-4 rounded-lg outline-none focus:border-blue-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition">
          Masuk
        </button>
        <p className="mt-4 text-center text-sm">
          Belum punya akun? <Link to="/register" className="text-pink-500 font-bold">Daftar</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;