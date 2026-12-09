import { useParams, Link } from "react-router-dom";
import menu from "../data/menu";

function DishDetails() {
  const { id } = useParams();
  const dish = menu.find((d) => d.id === Number(id));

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

      <p className="eyebrow">{dish.category}</p>
      <h1>{dish.name}</h1>
      <p className="lead">{dish.description}</p>
      <p className="price">${dish.price.toFixed(2)}</p>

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