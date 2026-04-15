import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/kodecontoh";

interface Product {
  id: number;
  user_id: number;
  name: string;
  price: number;
  description: string;
  stoc: number;
  image_url: string | null;
}

const UserDashboard = ({ search }: { search: string }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products/");
        setProducts(res.data);
      } catch (err) {
        console.error("Gagal mengambil produk:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (!search) {
      setFilteredProducts(products);
    } else {
      const result = products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredProducts(result);
    }
  }, [search, products]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-white">
        <div className="relative">
          {/* Loader dengan warna Bugenfil */}
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-pink-600 border-b-4 border-pink-100"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-pink-600 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fffafa] relative overflow-hidden">
      
      {/* ================= BACKGROUND SKETSA BATIK (Halus & Elegan) ================= */}
      <div 
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `url('https://www.transparenttextures.com/patterns/batik-fractal.png')`,
          backgroundSize: "400px",
          filter: "grayscale(100%) brightness(0.9)"
        }}
      />

      {/* ================= HERO SECTION ================= */}
      <header className="relative py-20 px-6 text-center">
        {/* Aksen Baris Atas */}
        <span className="text-pink-500 font-bold tracking-[0.4em] text-[10px] uppercase block mb-4">
          Premium Bougainvillea Florist
        </span>
        
        <h2 className="text-5xl md:text-6xl font-serif font-bold text-slate-800 tracking-tight">
          Bugenfil <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-400">Enchantment</span>
        </h2>
        
        <div className="mt-6 flex justify-center items-center gap-4">
          <div className="h-[1px] w-12 bg-pink-200"></div>
          <p className="text-slate-500 font-medium italic max-w-md">
            Membawa keindahan abadi kelopak Bugenfil ke dalam hunian Anda.
          </p>
          <div className="h-[1px] w-12 bg-pink-200"></div>
        </div>
      </header>

      {/* ================= GRID PRODUK ================= */}
   <main className="relative max-w-7xl mx-auto p-8 pt-0">
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
    {filteredProducts.map((product) => (
      <div
        key={product.id}
        className="group relative bg-white rounded-[3rem] transition-all duration-700 hover:-translate-y-3"
      >
        {/* BORDER SENI (Hanya muncul saat hover) */}
        <div className="absolute -inset-1 bg-gradient-to-br from-pink-500 to-blue-600 rounded-[3.1rem] opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-700 -z-10" />

        <div className="relative h-full bg-white rounded-[3rem] overflow-hidden border border-pink-50/50 shadow-[0_15px_35px_-15px_rgba(0,0,0,0.05)] group-hover:shadow-none transition-all duration-700">
          
          {/* IMAGE SECTION DENGAN ZOOM HALUS */}
          <div className="h-80 overflow-hidden relative">
            <img
              src={product.image_url || "https://via.placeholder.com/400x600?text=Bugenfil+Collection"}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
            />
            
            {/* GRADIENT OVERLAY (Vignette) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-700" />
            
            {/* FLOATING BADGE - GLASS STYLE */}
            <div className="absolute top-6 left-6">
              <div className="bg-white/20 backdrop-blur-xl border border-white/30 px-4 py-1.5 rounded-2xl shadow-xl">
                <p className="text-[10px] font-black text-white tracking-[0.2em] uppercase drop-shadow-md">
                  Exclusive
                </p>
              </div>
            </div>

            {/* STOK BADGE - MINIMALIST */}
            <div className="absolute bottom-6 right-6 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
               <span className="bg-pink-600 text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                 {product.stoc} in stock
               </span>
            </div>
          </div>

          {/* CONTENT SECTION - ELEGANT ALIGNMENT */}
          <div className="p-8 flex flex-col items-center">
            {/* Kategori Kecil */}
            <span className="text-[9px] text-pink-400 font-bold tracking-[0.4em] uppercase mb-2">
              Bougainvillea
            </span>
            
            <h3 className="text-2xl font-serif font-medium text-slate-800 text-center leading-tight mb-3 group-hover:text-pink-600 transition-colors">
              {product.name}
            </h3>
            
            {/* HARGA - MODERN BUTIK STYLE */}
            <div className="relative mb-6">
              <p className="text-xl font-light text-slate-400 line-through text-[12px] absolute -top-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500">
                Premium Choice
              </p>
              <p className="text-2xl font-serif italic font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-700 group-hover:from-pink-600 group-hover:to-pink-400 transition-all duration-700">
                Rp {product.price.toLocaleString("id-ID")}
              </p>
            </div>

            {/* BUTTON - MINIMALIST LUXURY */}
            <Link
              to={`/product/${product.id}`}
              className="group/btn relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-bold rounded-full transition-all duration-500 bg-slate-900 text-white hover:bg-transparent hover:text-slate-900 border-2 border-slate-900 w-full"
            >
              <span className="relative z-10 text-[10px] tracking-[0.3em] uppercase">Discover More</span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
            </Link>
          </div>
        </div>
      </div>
    ))}
  </div>

  {/* EMPTY STATE - SENI MINIMALIS */}
  {filteredProducts.length === 0 && (
    <div className="text-center py-40">
      <div className="relative inline-block">
        <div className="absolute inset-0 bg-pink-200 blur-3xl opacity-20 rounded-full animate-pulse" />
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-pink-300 relative mx-auto mb-6">
          <path d="M12 2L15 8L22 9L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9L9 8L12 2Z" />
        </svg>
      </div>
      <p className="text-slate-400 font-serif italic text-2xl tracking-wide">
        "Keindahan yang anda cari sedang mekar di tempat lain..."
      </p>
    </div>
  )}
</main>

      {/* FOOTER DECORATION */}
      <div className="py-20 flex flex-col items-center opacity-40">
        <div className="flex gap-2 mb-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-pink-400"></div>
          ))}
        </div>
        <div className="h-[1px] w-48 bg-gradient-to-r from-transparent via-pink-200 to-transparent" />
      </div>
    </div>
  );
};

export default UserDashboard;