import { useState } from "react";

function Cart({ cart }) {
  const [address, setAddress] = useState("");
  const [bkash, setBkash] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleOrder = async () => {
    if (!address || bkash.length !== 11) {
      alert("Enter valid address & bKash number");
      return;
    }

    const orderData = {
      items: cart,
      address,
      paymentMethod: "bKash",
      bkashNumber: bkash,
      total,
      status: "Pending",
      createdAt: new Date(),
    };

    try {
      const res = await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        alert("Order placed successfully!");
      } else {
        alert("Order failed");
      }
    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  };

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cart.map((item, i) => (
        <div key={i} className="cart-item">
          <p>{item.name}</p>
          <p>Size: {item.size}</p>
          <p>Qty: {item.qty}</p>
          <p>৳ {item.price * item.qty}</p>
        </div>
      ))}

      <h3>Total: ৳ {total}</h3>

      <textarea
        placeholder="Delivery Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <input
        type="text"
        placeholder="bKash Number"
        value={bkash}
        onChange={(e) => setBkash(e.target.value)}
      />

      <button onClick={handleOrder}>Confirm Order</button>
    </div>
  );
}

export default Cart;
