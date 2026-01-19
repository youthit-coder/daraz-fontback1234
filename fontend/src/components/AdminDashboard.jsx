import { useEffect, useState } from "react";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  // 🔹 Fetch all products
  useEffect(() => {
    fetch("http://localhost:5000/admin/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  // 🔹 Fetch all orders
  useEffect(() => {
    fetch("http://localhost:5000/admin/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.log(err));
  }, []);

  // 🔹 Update order status
  const updateStatus = async (id, status) => {
    await fetch(`http://localhost:5000/admin/order/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    setOrders((prev) =>
      prev.map((order) =>
        order._id === id ? { ...order, status } : order
      )
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛠 Admin Dashboard</h2>

      {/* Products */}
      <h3>📦 Products</h3>
      <table border="1" width="100%" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>৳ {p.price}</td>
              <td>{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Orders */}
      <h3 style={{ marginTop: "30px" }}>🧾 Orders</h3>
      <table border="1" width="100%" cellPadding="8">
        <thead>
          <tr>
            <th>Product</th>
            <th>Qty</th>
            <th>Size</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{o.productName}</td>
              <td>{o.qty}</td>
              <td>{o.size}</td>
              <td>{o.paymentMethod}</td>
              <td>{o.status}</td>
              <td>
                <button onClick={() => updateStatus(o._id, "Approved")}>
                  Approve
                </button>
                <button
                  style={{ marginLeft: "8px" }}
                  onClick={() => updateStatus(o._id, "Delivered")}
                >
                  Deliver
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
