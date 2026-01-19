import { useState } from "react";

function ProductCard({ item, cart, setCart, setCartCount }) {
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);

  // Add to Cart
  const handleAddToCart = () => {
    if (!size) {
      alert("Please select a size (M / L / XL)");
      return;
    }

    setCart([
      ...cart,
      {
        ...item,
        size,
        qty,
      },
    ]);

    setCartCount((prev) => prev + qty);
  };

  // Buy Now
  const handleBuyNow = () => {
    if (!size) {
      alert("Please select a size (M / L / XL)");
      return;
    }
    setShowPayment(true);
  };

  // 🔹 Payment with Backend fetch
  const handlePayment = async () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    // ✅ bKash payment
    if (paymentMethod === "bKash") {
      try {
        setLoading(true);

        const res = await fetch(
          "http://localhost:5000/bkash/create-payment",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              amount: item.price * qty,
            }),
          }
        );

        const data = await res.json();

        // 🔹 redirect to bKash payment page
        if (data?.bkashURL) {
          window.location.href = data.bkashURL;
        } else {
          alert("bKash payment failed");
        }
      } catch (error) {
        console.log(error);
        alert("Server error");
      } finally {
        setLoading(false);
      }
      return;
    }

    // 🔹 Other payment (temporary)
    alert(
      `Payment Successful!
Product: ${item.name}
Size: ${size}
Quantity: ${qty}
Payment: ${paymentMethod}`
    );

    setShowPayment(false);
    setPaymentMethod("");
    setSize("");
    setQty(1);
  };

  return (
    <div className="product">
      <img src={item.img} alt={item.name} />
      <h3>{item.name}</h3>
      <p>৳ {item.price}</p>

      {/* Size */}
      <div className="size-box">
        <span>Select Size:</span>
        {["M", "L", "XL"].map((s) => (
          <button
            key={s}
            className={size === s ? "size active" : "size"}
            onClick={() => setSize(s)}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Quantity */}
      <div className="qty-box">
        <button onClick={() => qty > 1 && setQty(qty - 1)}>-</button>
        <span>{qty}</span>
        <button onClick={() => setQty(qty + 1)}>+</button>
      </div>

      <button onClick={handleAddToCart}>Add to Cart</button>

      <button className="buy" onClick={handleBuyNow}>
        Buy Now
      </button>

      {/* Payment */}
      {showPayment && (
        <div className="payment-box">
          <h4>Select Payment Method</h4>

          <label>
            <input
              type="radio"
              name={`payment-${item.id}`}
              onChange={() => setPaymentMethod("bKash")}
            />
            bKash
          </label>

          <label>
            <input
              type="radio"
              name={`payment-${item.id}`}
              onChange={() => setPaymentMethod("Nagad")}
            />
            Nagad
          </label>

          <label>
            <input
              type="radio"
              name={`payment-${item.id}`}
              onChange={() => setPaymentMethod("Visa Card")}
            />
            Visa Card
          </label>

          <button className="pay" onClick={handlePayment} disabled={loading}>
            {loading ? "Processing..." : "Pay Now"}
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductCard;
