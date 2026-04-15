import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/kodecontoh";
import {
  ShoppingCart,
  ArrowLeft,
  MapPin,
  PackageCheck
} from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: number;
  stoc: number;
  image_url: string;
  description?: string;
}

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [others, setOthers] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/products/${id}`);
      setProduct(res.data);

      const all = await api.get("/products/");
      setOthers(all.data.filter((p: Product) => p.id !== Number(id)));

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!product) return;

    try {
      setAdding(true);

      await api.post("/cart", {
        product_id: product.id,
        quantity
      });

      alert("Berhasil masuk keranjang!");
    } catch (err) {
      alert("Gagal menambah ke keranjang");
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div style={center}>Loading...</div>;
  if (!product) return <div style={center}>Produk tidak ditemukan</div>;

  return (
    <div style={container}>

      {/* BACK */}
      <button onClick={() => navigate(-1)} style={backBtn}>
        <ArrowLeft size={18} /> Kembali
      </button>

      {/* MAIN */}
      <div style={grid}>

        {/* IMAGE */}
        <div style={imageBox}>
          {product.image_url ? (
            <img src={product.image_url} style={image} />
          ) : (
            <PackageCheck size={70} color="#ccc" />
          )}
        </div>

        {/* INFO */}
        <div style={infoBox}>

          <h1 style={title}>{product.name}</h1>

          <p style={price}>
            Rp {product.price.toLocaleString("id-ID")}
          </p>

          <div style={stockBox}>
            <MapPin size={14} />
            Stok: {product.stoc}
          </div>

          <p style={desc}>
            {product.description || "Tidak ada deskripsi"}
          </p>

          {/* QTY */}
          <div style={qtyBox}>
            <button style={qtyBtn} onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
            <span style={{ fontWeight: 700 }}>{quantity}</span>
            <button
              style={qtyBtn}
              onClick={() => setQuantity(q => (q < product.stoc ? q + 1 : q))}
            >
              +
            </button>
          </div>

          {/* BUTTON */}
          <div style={btnBox}>

            <button
              onClick={handleAddToCart}
              disabled={adding}
              style={cartBtn}
            >
              <ShoppingCart size={18} />
              {adding ? "Memproses..." : "Tambah Keranjang"}
            </button>

          </div>

        </div>
      </div>

      {/* =================== PRODUK LAIN =================== */}
      <div style={otherSection}>
        <h2 style={otherTitle}>Produk Lainnya</h2>

        <div style={otherGrid}>
          {others.map((item) => (
            <div
              key={item.id}
              style={card}
              onClick={() => navigate(`/product/${item.id}`)}
            >
              <img src={item.image_url} style={cardImg} />
              <div style={cardBody}>
                <p style={cardName}>{item.name}</p>
                <p style={cardPrice}>
                  Rp {item.price.toLocaleString("id-ID")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default ProductDetail;

/* ================= STYLE ELEGAN ================= */

const container: React.CSSProperties = {
  maxWidth: "1100px",
  margin: "40px auto",
  padding: "20px",
  fontFamily: "Inter, system-ui, sans-serif",
};

const backBtn: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  border: "none",
  background: "transparent",
  cursor: "pointer",
  marginBottom: "20px",
  color: "#555",
  fontWeight: 600
};

const grid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "40px",
};

const imageBox: React.CSSProperties = {
  background: "linear-gradient(145deg,#f8f9fa,#ffffff)",
  borderRadius: "24px",
  height: "480px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
};

const image: React.CSSProperties = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  borderRadius: "24px"
};

const infoBox: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "14px"
};

const title: React.CSSProperties = {
  fontSize: "34px",
  fontWeight: 800,
  color: "#2d3436"
};

const price: React.CSSProperties = {
  fontSize: "26px",
  color: "#00b894",
  fontWeight: 800
};

const stockBox: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  color: "#636e72"
};

const desc: React.CSSProperties = {
  color: "#636e72",
  lineHeight: 1.6
};

const qtyBox: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
  marginTop: "10px"
};

const qtyBtn: React.CSSProperties = {
  width: "36px",
  height: "36px",
  borderRadius: "10px",
  border: "1px solid #eee",
  background: "#fff",
  cursor: "pointer",
  fontSize: "18px",
  fontWeight: "bold"
};

const btnBox: React.CSSProperties = {
  marginTop: "20px"
};

const cartBtn: React.CSSProperties = {
  padding: "14px",
  borderRadius: "14px",
  border: "none",
  background: "linear-gradient(135deg,#0984e3,#74b9ff)",
  color: "white",
  fontWeight: 700,
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  gap: "10px"
};

/* ================= PRODUK LAIN ================= */

const otherSection: React.CSSProperties = {
  marginTop: "70px"
};

const otherTitle: React.CSSProperties = {
  fontSize: "22px",
  fontWeight: 800,
  marginBottom: "20px",
  color: "#2d3436"
};

const otherGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
  gap: "20px"
};

const card: React.CSSProperties = {
  background: "#fff",
  borderRadius: "16px",
  overflow: "hidden",
  boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
  cursor: "pointer",
  transition: "0.2s"
};

const cardImg: React.CSSProperties = {
  width: "100%",
  height: "140px",
  objectFit: "cover"
};

const cardBody: React.CSSProperties = {
  padding: "12px"
};

const cardName: React.CSSProperties = {
  fontWeight: 700,
  fontSize: "14px",
  marginBottom: "5px",
  color: "#2d3436"
};

const cardPrice: React.CSSProperties = {
  color: "#00b894",
  fontWeight: 800
};

const center: React.CSSProperties = {
  textAlign: "center",
  padding: "100px"
};