import { Link } from "react-router-dom";
import menu from "../data/menu";

function Home() {
  const pizzas = menu.filter((dish) => dish.category === "Pizza");

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">Wood-fired pizzeria in Beirut</p>
            <h1>Pizza from a wood oven, ready in 15 minutes.</h1>
            <p className="lead">
              Our dough is made every morning and rests for 24 hours before it is baked.
              Order online for delivery or pickup.
            </p>
            <Link to="/menu" className="btn">See the menu</Link>
          </div>
          <img className="hero-img" src="images/hero.jpg" alt="Pizza coming out of a wood-fired oven" />
        </div>
      </section>

      <section className="info-strip">
        <div className="container info-grid">
          <p><strong>Open</strong> every day, 12:00 to 23:00</p>
          <p><strong>Delivery</strong> within 5 km, $2 fee</p>
          <p><strong>Pickup</strong> ready in about 15 minutes</p>
        </div>
      </section>

      <section className="container page narrow">
        <h2>Our pizzas</h2>
        {pizzas.map((dish) => (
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
            </div>
          </div>
        ))}
        <Link to="/menu" className="text-link">Full menu</Link>
      </section>
    </>
  );
}

export default Home;