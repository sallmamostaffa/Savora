import { useState } from "react";
import api from "../../api/client";

const statusOptions = ["Pending", "Preparing", "Out for Delivery", "Delivered"];

export default function AdminPage({ orders, setOrders, stats, setStats, products, categories, loadMenu }) {
  const [newProduct, setNewProduct] = useState({
    name: "",
    nameAr: "",
    description: "",
    descriptionAr: "",
    price: "",
    category: "",
  });
  const [newCategory, setNewCategory] = useState({ name: "", nameAr: "" });
  const [productImage, setProductImage] = useState(null);

  const refreshDashboard = async () => {
    const [o, s] = await Promise.all([api.get("/orders"), api.get("/orders/stats/summary")]);
    setOrders(o.data);
    setStats(s.data);
  };

  const createCategory = async () => {
    await api.post("/products/categories", newCategory);
    setNewCategory({ name: "", nameAr: "" });
    loadMenu();
  };

  const createProduct = async () => {
    const fd = new FormData();
    Object.entries(newProduct).forEach(([k, v]) => fd.append(k, v));
    if (productImage) fd.append("image", productImage);
    await api.post("/products", fd);
    setNewProduct({ name: "", nameAr: "", description: "", descriptionAr: "", price: "", category: "" });
    setProductImage(null);
    loadMenu();
  };

  return (
    <section className="space-y-6">
      <div className="ef-card p-4">
        <h2 className="text-2xl font-black text-[#b71c1c]">Savora Admin Dashboard</h2>
        <p className="text-[#666666]">Manage premium menu items and live customer orders.</p>
      </div>
      <button onClick={refreshDashboard} className="px-4 py-2 ef-btn-primary">
        Refresh Dashboard
      </button>
      <div className="grid md:grid-cols-3 gap-4">
        {[["Orders", stats?.totalOrders || 0], ["Revenue", `$${(stats?.revenue || 0).toFixed(2)}`], ["Delivered", stats?.statusCounts?.Delivered || 0]].map((k) => (
          <div key={k[0]} className="ef-card p-5 rounded-xl">
            <p className="text-[#666666]">{k[0]}</p>
            <p className="text-2xl font-bold text-[#b71c1c]">{k[1]}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="ef-card p-5 rounded-2xl space-y-2">
          <h3 className="font-bold">Manage Categories</h3>
          <input value={newCategory.name} onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })} placeholder="English Name" className="w-full border border-[#efc5bf] bg-[#fff8f6] p-2 rounded-lg" />
          <input value={newCategory.nameAr} onChange={(e) => setNewCategory({ ...newCategory, nameAr: e.target.value })} placeholder="Arabic Name" className="w-full border border-[#efc5bf] bg-[#fff8f6] p-2 rounded-lg" />
          <button onClick={createCategory} className="px-3 py-2 ef-btn-primary">Add Category</button>
          <div className="space-y-2">
            {categories.map((c) => (
              <div key={c._id} className="flex justify-between bg-[#fff1ed] rounded p-2">
                <span>{c.name}</span>
                <div className="space-x-2">
                  <button onClick={async () => { const name = prompt("Category name", c.name); const nameAr = prompt("Category name AR", c.nameAr); if (name && nameAr) { await api.put(`/products/categories/${c._id}`, { name, nameAr }); loadMenu(); } }} className="text-[#b71c1c]">Edit</button>
                  <button onClick={async () => { await api.delete(`/products/categories/${c._id}`); loadMenu(); }} className="text-[#d32f2f]">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ef-card p-5 rounded-2xl space-y-2">
          <h3 className="font-bold">Manage Products</h3>
          <input value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} placeholder="Name" className="w-full border border-[#efc5bf] bg-[#fff8f6] p-2 rounded-lg" />
          <input value={newProduct.nameAr} onChange={(e) => setNewProduct({ ...newProduct, nameAr: e.target.value })} placeholder="Name AR" className="w-full border border-[#efc5bf] bg-[#fff8f6] p-2 rounded-lg" />
          <input value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} placeholder="Description" className="w-full border border-[#efc5bf] bg-[#fff8f6] p-2 rounded-lg" />
          <input value={newProduct.descriptionAr} onChange={(e) => setNewProduct({ ...newProduct, descriptionAr: e.target.value })} placeholder="Description AR" className="w-full border border-[#efc5bf] bg-[#fff8f6] p-2 rounded-lg" />
          <input type="number" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} placeholder="Price" className="w-full border border-[#efc5bf] bg-[#fff8f6] p-2 rounded-lg" />
          <select value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} className="w-full border border-[#efc5bf] bg-[#fff8f6] p-2 rounded-lg"><option value="">Category</option>{categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select>
          <input type="file" onChange={(e) => setProductImage(e.target.files[0])} className="w-full border border-[#efc5bf] bg-[#fff8f6] p-2 rounded-lg" />
          <button onClick={createProduct} className="px-3 py-2 ef-btn-primary">Add Product</button>
          <div className="max-h-48 overflow-auto space-y-2">
            {products.map((p) => (
              <div key={p._id} className="flex justify-between bg-[#fff1ed] rounded p-2">
                <span>{p.name}</span>
                <div className="space-x-2">
                  <button onClick={async () => { const name = prompt("Product name", p.name); if (name) { await api.put(`/products/${p._id}`, { name }); loadMenu(); } }} className="text-[#b71c1c]">Edit</button>
                  <button onClick={async () => { await api.delete(`/products/${p._id}`); loadMenu(); }} className="text-[#d32f2f]">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ef-card rounded-2xl overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#fff1ed]">
              <th className="p-3">Customer</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id} className="border-b border-[#f1d8d3]">
                <td className="p-3">{o.user?.name}</td>
                <td className="text-[#b71c1c] font-semibold">${o.total}</td>
                <td>
                  <select
                    value={o.orderStatus}
                    className="border border-[#efc5bf] rounded-lg bg-[#fff8f6] px-2 py-1"
                    onChange={async (e) => {
                      await api.put(`/orders/${o._id}/status`, { orderStatus: e.target.value });
                      setOrders((prev) => prev.map((x) => (x._id === o._id ? { ...x, orderStatus: e.target.value } : x)));
                    }}
                  >
                    {statusOptions.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
