import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ onSearch }: { onSearch: (query: string) => void }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  const userRole = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onSearch(searchTerm.trim());
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-500 ${
      isScrolled ? "py-0 shadow-2xl" : "py-0"
    }`}>
      
      {/* GARIS GRADASI AKSEN ATAS (Bugenfil Pink ke Deep Blue) */}
      <div className="h-[4px] w-full bg-gradient-to-r from-pink-600 via-rose-400 to-blue-900 shadow-sm" />

      {/* MAIN CONTAINER */}
      <div className="relative bg-white/95 backdrop-blur-md overflow-hidden">
        
        {/* BACKGROUND SKETSA BATIK HALUS */}
        <div 
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: `url('https://www.transparenttextures.com/patterns/batik-fractal.png')`,
            backgroundSize: "350px",
            filter: "grayscale(100%)"
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-10">
          
          {/* LOGO - Elegant Bugenfil Style */}
          <Link to="/" className="flex items-center gap-4 shrink-0 group">
            <div className="relative flex items-center justify-center">
              {/* SVG Bunga Bugenfil Minimalis (3 Kelopak Khas Bougainvillea) */}
              <svg width="40" height="40" viewBox="0 0 100 100" className="drop-shadow-md group-hover:rotate-12 transition-transform duration-500">
                <path d="M50 50 Q70 10 90 50 T50 90 Q30 90 10 50 T50 10 Z" fill="url(#bugenfilGradient)" opacity="0.8"/>
                <path d="M50 50 Q85 30 85 70 T50 70 Q15 70 15 30 T50 50 Z" fill="url(#bugenfilGradient)" opacity="0.6" transform="rotate(45 50 50)"/>
                <circle cx="50" cy="50" r="4" fill="#fff" />
                <defs>
                  <linearGradient id="bugenfilGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#db2777', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#2563eb', stopOpacity: 1 }} />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            
            <div className="flex flex-col border-l-2 border-pink-100 pl-4">
              <span className="text-2xl font-serif font-black tracking-[-0.02em] text-slate-800 leading-none">
                BUGEN<span className="text-pink-600">FIL</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.4em] text-pink-400 font-bold mt-1">Premium Florist</span>
            </div>
          </Link>

          {/* SEARCH BAR - Clean Luxury Pink Glow */}
          <form onSubmit={handleSearch} className="flex-1 max-w-lg relative group">
            <input
              type="text"
              placeholder="Cari koleksi Bugenfil..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                onSearch(e.target.value);
              }}
              className="w-full pl-6 pr-12 py-3 bg-pink-50/30 border-b-2 border-pink-100 
                       focus:border-pink-500 focus:bg-white outline-none transition-all 
                       text-sm font-medium placeholder:text-pink-300 placeholder:italic"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-pink-400 group-focus-within:text-pink-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </button>
          </form>

          {/* MENU NAVIGASI */}
          <div className="flex items-center gap-8">
            <Link to="/" className="text-[11px] font-black tracking-[0.2em] text-slate-600 hover:text-pink-600 transition-colors uppercase">
              Beranda
            </Link>

            {/* CART */}
            {token && (
              <Link to="/cart" className="relative p-2 rounded-full hover:bg-pink-50 text-slate-700 hover:text-pink-600 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-pink-600 text-[8px] font-bold text-white ring-2 ring-white">
                  0
                </span>
              </Link>
            )}

            {/* SELLER DASHBOARD */}
            {userRole === "seller" && (
              <Link to="/seller/dashboard" className="px-5 py-2 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-pink-600 transition-all shadow-md active:scale-95">
                Dashboard
              </Link>
            )}

            {/* AUTH */}
            {token ? (
              <button onClick={handleLogout} className="text-[10px] font-bold text-red-500 hover:text-red-700 transition-colors uppercase tracking-[0.15em]">
                Logout
              </button>
            ) : (
              <Link to="/login" className="px-6 py-2 bg-gradient-to-r from-pink-600 to-rose-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full hover:shadow-lg hover:shadow-pink-200 transition-all active:scale-95">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* GARIS AKSEN BAWAH (Sangat Halus) */}
      <div className="h-[1px] w-full bg-pink-100/50" />
    </nav>
  );
};

export default Navbar;