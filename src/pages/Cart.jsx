import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const DELIVERY_FEE = 2;
const steps = ["Order received", "In the oven", "Out for delivery", "Delivered"];

function Cart() {
  const { items, total, changeQty, removeFromCart, clearCart } = useCart();
  const [order, setOrder] = useState(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!order || step === steps.length - 1) return;
    const timer = setTimeout(() => setStep(step + 1), 5000);
    return () => clearTimeout(timer);
  }, [order, step]);

  function placeOrder(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    setOrder({
      number: Math.floor(1000 + Math.random() * 9000),
      name: form.get("name"),
      address: form.get("address"),
      total: total + DELIVERY_FEE,
    });
    setStep(0);
    clearCart();
  }

  if (order) {
    return (
      <div className="container page narrow">
        <p className="eyebrow">Order #{order.number}</p>
        <h1>Thanks, {order.name}. Your order is in.</h1>
        <p className="lead">
          Delivering to {order.address}. Total ${order.total.toFixed(2)}, cash on delivery.
        </p>
        <ol className="tracker">
          {steps.map((label, index) => (
            <li key={label} className={index <= step ? "done" : ""}>
              {label}
            </li>
          ))}
        </ol>
        <Link to="/menu" className="text-link">Back to the menu</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container page narrow">
        <h1>Your cart is empty</h1>
        <Link to="/menu" className="btn">See the menu</Link>
      </div>
    );
  }

  return (
    <div className="container page">
      <h1>Your order</h1>
      <div className="cart-layout">
        <div>
          {items.map((item) => (
            <div key={item.id} className="cart-row">
              <span className="cart-name">{item.name}</span>
              <div className="qty">
                <button onClick={() => changeQty(item.id, -1)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => changeQty(item.id, 1)}>+</button>
              </div>
              <strong>${(item.price * item.qty).toFixed(2)}</strong>
              <button className="remove" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>

        <form className="checkout" onSubmit={placeOrder}>
          <h2>Delivery details</h2>
          <label>
            Name
            <input name="name" required />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" required />
          </label>
          <label>
            Address
            <input name="address" required />
          </label>
          <p className="row">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </p>
          <p className="row">
            <span>Delivery</span>
            <span>${DELIVERY_FEE.toFixed(2)}</span>
          </p>
          <p className="row total">
            <span>Total</span>
            <span>${(total + DELIVERY_FEE).toFixed(2)}</span>
          </p>
          <button className="btn" type="submit">Place order</button>
        </form>
      </div>
    </div>
  );
}

export default Cart;