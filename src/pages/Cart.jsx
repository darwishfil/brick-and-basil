import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { items, total, changeQty, removeFromCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container page narrow">
        <h1>Your cart is empty</h1>
        <Link to="/menu" className="btn">See the menu</Link>
      </div>
    );
  }

  return (
    <div className="container page narrow">
      <h1>Your order</h1>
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
      <p className="row total">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </p>
    </div>
  );
}

export default Cart;