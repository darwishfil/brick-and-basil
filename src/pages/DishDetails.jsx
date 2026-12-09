import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import menu from "../data/menu";
import { useCart } from "../context/CartContext";

function DishDetails() {
  const { id } = useParams();
  const dish = menu.find((d) => d.id === Number(id));
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);

  if (!dish) {
    return (
      <div className="container page narrow">
        <h1>Dish not found</h1>
        <Link to="/menu" className="text-link">Back to the menu</Link>
      </div>
    );
  }

  const related = menu.filter((d) => d.category === dish.category && d.id !== dish.id);

  return (
    <div className="container page narrow">
      <Link to="/menu" className="text-link">Back to the menu</Link>

      <img className="dish-img" src={dish.image} alt={dish.name} />

      <p className="eyebrow">{dish.category}</p>
      <h1>{dish.name}</h1>
      <p className="lead">{dish.description}</p>
      <p className="price">${dish.price.toFixed(2)}</p>

      <button
        className="btn"
        onClick={() => {
          addToCart(dish);
          setAddedId(dish.id);
        }}
      >
        Add to cart
      </button>

      {addedId === dish.id && (
        <p className="success">
          Added to your cart. <Link to="/cart">View cart</Link>
        </p>
      )}

      {related.length > 0 && (
        <div className="related">
          <h2>More from {dish.category}</h2>
          {related.map((d) => (
            <div key={d.id} className="related-row">
              <Link to={`/menu/${d.id}`}>{d.name}</Link>
              <span>${d.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DishDetails;