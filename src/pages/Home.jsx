import { Link } from "react-router-dom";
import menu from "../data/menu";

function Home() {
  const pizzas = menu.filter((dish) => dish.category === "Pizza");

  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Wood-fired pizzeria in Beirut</p>
          <h1>Pizza from a wood oven, ready in 15 minutes.</h1>
          <p className="lead">
            Our dough is made every morning and rests for 24 hours before it is baked.
            Order online for delivery or pickup.
          </p>
          <Link to="/menu" className="btn">See the menu</Link>
        </div>
      </section>

      <section className="container page narrow">
        <h2>Our pizzas</h2>
        {pizzas.map((dish) => (
          <div key={dish.id} className="menu-item">
            <div>
              <h3>
                <Link to={`/menu/${dish.id}`}>{dish.name}</Link>
              </h3>
              <p>{dish.description}</p>
            </div>
            <strong>${dish.price.toFixed(2)}</strong>
          </div>
        ))}
        <Link to="/menu" className="text-link">Full menu</Link>
      </section>
    </>
  );
}

export default Home;