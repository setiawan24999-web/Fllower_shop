import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/kodecontoh";

interface Product {
  id: number;
  name: string;
  price: number;
  stoc: number;
  description: string;
  image_url?: string;
}

const SellerDashboard = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    price: 0,
    description: "",
    stoc: 0,
    image: null as File | null,
  });

  const navigate = useNavigate();

  // ================= CHECK ROLE =================
  useEffect(() => {
    if (localStorage.getItem("role") !== "seller") {
      navigate("/");
      return;
    }
    loadProducts();
  }, []);

  // ================= GET ALL PRODUCTS =================
  const loadProducts = async () => {
    try {
      const res = await api.get("/products/");
      setProducts(res.data);
    } catch (err) {
      console.error("GET PRODUCTS ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  // ================= CREATE PRODUCT =================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      let imageUrl = "";

      // 1. UPLOAD IMAGE (WAJIB SESUAI BACKEND)
      if (form.image) {
        const fd = new FormData();
        fd.append("file", form.image);

        const upload = await api.post(
          "/products/upload-image",
          fd,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        imageUrl = upload.data.image_url;
      }

      // 2. CREATE PRODUCT
      await api.post("/products/", {
        name: form.name,
        price: form.price,
        description: form.description,
        stoc: form.stoc,
        image_url: imageUrl,
      });

      // reset
      setForm({
        name: "",
        price: 0,
        description: "",
        stoc: 0,
        image: null,
      });

      setOpen(false);
      loadProducts();

    } catch (err) {
      console.error("CREATE PRODUCT ERROR:", err);
      alert("Gagal membuat produk");
    }
  };

  // ================= DELETE =================
  const deleteProduct = async (id: number) => {
    try {
      await api.delete(`/products/${id}`);
      loadProducts();
    } catch (err) {
      console.error("DELETE ERROR:", err);
      alert("Gagal hapus produk");
    }
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="p-8 max-w-6xl mx-auto">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Seller Dashboard</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Tambah Produk
        </button>
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded w-[400px] space-y-3"
          >

            <input
              placeholder="Nama"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border p-2"
            />

            <input
              type="number"
              placeholder="Harga"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
              className="w-full border p-2"
            />

            <input
              type="number"
              placeholder="Stok"
              value={form.stoc}
              onChange={(e) => setForm({ ...form, stoc: Number(e.target.value) })}
              className="w-full border p-2"
            />

            <textarea
              placeholder="Deskripsi"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border p-2"
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setForm({
                  ...form,
                  image: e.target.files?.[0] || null,
                })
              }
            />

            <div className="flex gap-2">
              <button className="bg-green-600 text-white flex-1 py-2">
                Simpan
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="bg-gray-400 text-white flex-1 py-2"
              >
                Batal
              </button>
            </div>

          </form>
        </div>
      )}

      {/* TABLE */}
      <table className="w-full border mt-4">
        <thead>
          <tr className="bg-gray-100">
            <th>Gambar</th>
            <th>Nama</th>
            <th>Harga</th>
            <th>Stok</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-t text-center">

              <td>
                {p.image_url ? (
                  <img
                    src={p.image_url}
                    className="w-12 h-12 object-cover mx-auto"
                  />
                ) : "-"}
              </td>

              <td>{p.name}</td>
              <td>Rp {p.price.toLocaleString()}</td>
              <td>{p.stoc}</td>

              <td>
                <button
                  onClick={() => deleteProduct(p.id)}
                  className="text-red-600"
                >
                  Hapus
                </button>
              </td>

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default SellerDashboard;