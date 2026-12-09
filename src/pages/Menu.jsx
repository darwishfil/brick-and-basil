import { useState } from "react";
import { Link } from "react-router-dom";
import menu from "../data/menu";
import { useCart } from "../context/CartContext";

const categories = ["All", ...new Set(menu.map((dish) => dish.category))];

function Menu() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const { addToCart } = useCart();

  const shown = menu.filter((dish) => {
    const matchesSearch = dish.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || dish.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container page narrow">
      <h1>Menu</h1>

      <input
        className="search"
        type="search"
        placeholder="Search the menu"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="tabs">
        {categories.map((c) => (
          <button
            key={c}
            className={c === category ? "tab active" : "tab"}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div>
        {shown.map((dish) => (
          <div key={dish.id} className="menu-item">
            <img className="thumb" src={dish.image} alt={dish.name} />
            <div className="menu-text">
              <h3>
                <Link to={`/menu/${dish.id}`}>{dish.name}</Link>
              </h3>
              <p>{dish.description}</p>
            </div>
            <div className="menu-right">
              <strong>${dish.price.toFixed(2)}</strong>
              <button className="btn btn-small" onClick={() => addToCart(dish)}>
                Add
              </button>
            </div>
          </div>
        ))}
      </div>

      {shown.length === 0 && (
        <p className="muted">Nothing on the menu matches "{search}".</p>
      )}
    </div>
  );
}

export default Menu;