import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/kodecontoh"; 

const Register = () => {
  // Samakan persis dengan UserCreate di Python
  const [formData, setFormData] = useState({ 
    email: "", 
    password: "", 
    asal: "",
    role: "user" 
  });
  
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Endpoint register Anda adalah POST /user/
      await api.post("/user", formData); 
      alert("Registrasi Berhasil!");
      navigate("/login"); 
    } catch (err: any) {
      alert(err.response?.data?.detail || "Registrasi Gagal, cek koneksi ke server.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleRegister} className="p-8 bg-white shadow-md rounded-2xl w-96 border border-pink-100">
        <h2 className="text-2xl font-bold mb-6 text-center text-pink-600">Daftar Akun</h2>
        <input 
          type="email" placeholder="Email" required
          className="w-full p-2 border mb-4 rounded-lg outline-none focus:border-pink-500"
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        <input 
          type="text" placeholder="Asal Kota" required
          className="w-full p-2 border mb-4 rounded-lg outline-none focus:border-pink-500"
          onChange={(e) => setFormData({...formData, asal: e.target.value})}
        />
        <input 
          type="password" placeholder="Password" required
          className="w-full p-2 border mb-4 rounded-lg outline-none focus:border-pink-500"
          onChange={(e) => setFormData({...formData, password: e.target.value})}
        />
        <button className="w-full bg-pink-500 text-white py-2 rounded-lg font-bold hover:bg-pink-600 transition">
          Daftar Sekarang
        </button>
        <p className="mt-4 text-center text-sm">
          Sudah punya akun? <Link to="/login" className="text-blue-500 font-bold">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;