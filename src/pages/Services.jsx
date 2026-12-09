import { Link } from "react-router-dom";

const services = [
  { title: "Delivery", text: "We deliver within 5 km for a $2 fee. Most orders arrive in 30 to 40 minutes." },
  { title: "Pickup", text: "Order online and collect at the counter. Pickup orders are ready in about 15 minutes." },
  { title: "Dine in", text: "30 seats inside. Call ahead for groups of more than six." },
  { title: "Birthday parties", text: "Pizza and dessert packages for 10 to 40 people. Book two days in advance." },
];

const steps = [
  "Choose your dishes on the menu page and add them to your cart.",
  "Open the cart and enter your name, phone and address.",
  "Place the order and follow it until it is delivered.",
];

function Services() {
  return (
    <div className="container page narrow">
      <h1>Services</h1>

      {services.map((service) => (
        <div key={service.title} className="service">
          <h2>{service.title}</h2>
          <p>{service.text}</p>
        </div>
      ))}

      <h2 className="eyebrow">Ordering online</h2>
      <ol className="steps">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <Link to="/menu" className="btn">Start an order</Link>
    </div>
  );
}

export default Services;