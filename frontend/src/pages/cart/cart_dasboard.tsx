import { useEffect, useState } from "react";
import api from "../../api/kodecontoh";
import { useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";

interface CartItem {
  id: number;
  product_id: number;
  name: string;
  price: number;
  quantity: number;
  image_url?: string;
  stock: number;
}

const CartPage = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await api.get("/cart");
      setCart(res.data);
    } catch (err) {
      console.error("Gagal ambil cart", err);
    } finally {
      setLoading(false);
    }
  };

  // ================= TOGGLE CHECKBOX =================
  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  // ================= UPDATE QTY =================
  const updateQty = async (item: CartItem, newQty: number) => {
    if (newQty < 1) return;

    setUpdating(true);
    try {
      await api.patch(`/cart/${item.id}`, {
        quantity: newQty,
      });

      setCart((prev) =>
        prev.map((c) =>
          c.id === item.id ? { ...c, quantity: newQty } : c
        )
      );
    } catch (err) {
      console.error("Gagal update qty");
    } finally {
      setUpdating(false);
    }
  };

  // ================= DELETE =================
  const removeItem = async (id: number) => {
    try {
      await api.delete(`/cart/${id}`);
      setCart((prev) => prev.filter((item) => item.id !== id));
      setSelected((prev) => prev.filter((i) => i !== id));
    } catch (err) {
      console.error("Gagal hapus item");
    }
  };

  // ================= TOTAL SELECTED =================
  const selectedItems = cart.filter((item) =>
    selected.includes(item.id)
  );

  const totalPrice = selectedItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // ================= WHATSAPP CHECKOUT =================
// ================= WHATSAPP CHECKOUT =================
const handleWhatsAppCheckout = () => {
  const phone = "6282396353496"; // ✅ FIX NOMOR (WA format Indonesia)

  if (selectedItems.length === 0) {
    alert("Pilih barang terlebih dahulu!");
    return;
  }

  let message = `Halo Kak 👋\n\n`;
  message += `Selamat Malam 🌸\n`;
  message += `Terima kasih sudah berbelanja di toko kami 🙏\n\n`;

  message += `Berikut detail pesanan saya:\n\n`;

  message += `================================\n`;
  message += `PRODUK | QTY | HARGA\n`;
  message += `--------------------------------\n`;

  selectedItems.forEach((item) => {
    const subtotal = item.price * item.quantity;

    message += `${item.name} | ${item.quantity} | Rp ${subtotal.toLocaleString("id-ID")}\n`;
  });

  message += `================================\n\n`;

  message += `TOTAL PEMBAYARAN: Rp ${totalPrice.toLocaleString("id-ID")}\n\n`;

  message += `Mohon untuk segera diproses ya Kak 🙏\n`;
  message += `Saya tunggu konfirmasinya 😊`;

  const encodedMessage = encodeURIComponent(message);

  const url = `https://wa.me/${phone}?text=${encodedMessage}`;

  // ✅ lebih bagus: buka tab baru (tidak ganggu website)
  window.open(url, "_blank");
};
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading cart...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold flex items-center gap-2 mb-6">
        <ShoppingBag /> Keranjang Belanja
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          Keranjang masih kosong
        </div>
      ) : (
        <div className="space-y-4">

          {/* SELECT ALL INFO */}
          <div className="flex justify-between items-center mb-2">
            <button
              onClick={() =>
                setSelected(
                  selected.length === cart.length
                    ? []
                    : cart.map((i) => i.id)
                )
              }
              className="text-sm text-blue-500 font-bold"
            >
              {selected.length === cart.length
                ? "Unselect All"
                : "Select All"}
            </button>

            <span className="text-sm text-gray-500">
              {selected.length} dipilih
            </span>
          </div>

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border"
            >

              {/* CHECKBOX */}
              <input
                type="checkbox"
                checked={selected.includes(item.id)}
                onChange={() => toggleSelect(item.id)}
              />

              {/* IMAGE */}
              <img
                src={item.image_url || "https://via.placeholder.com/100"}
                className="w-20 h-20 object-cover rounded-lg"
              />

              {/* INFO */}
              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{item.name}</h3>
                <p className="text-pink-600 font-semibold">
                  Rp {item.price.toLocaleString("id-ID")}
                </p>
              </div>

              {/* QTY */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQty(item, item.quantity - 1)}
                  className="p-2 bg-gray-100 rounded"
                >
                  <Minus size={16} />
                </button>

                <span className="w-10 text-center font-bold">
                  {item.quantity}
                </span>

                <button
                  onClick={() => updateQty(item, item.quantity + 1)}
                  className="p-2 bg-gray-100 rounded"
                  disabled={item.quantity >= item.stock}
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* DELETE */}
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 />
              </button>
            </div>
          ))}

          {/* TOTAL */}
          <div className="mt-6 p-5 bg-gray-50 rounded-xl flex justify-between items-center">
            <h2 className="text-lg font-bold">Total</h2>
            <h2 className="text-xl font-bold text-green-600">
              Rp {totalPrice.toLocaleString("id-ID")}
            </h2>
          </div>

          {/* WHATSAPP BUTTON */}
          <button
            onClick={handleWhatsAppCheckout}
            className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-bold"
          >
            Pesan via WhatsApp
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;