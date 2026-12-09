import menu from "./data/menu";

function App() {
  return (
    <div>
      <h1>Brick &amp; Basil</h1>
      <ul>
        {menu.map((dish) => (
          <li key={dish.id}>
            {dish.name}: ${dish.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;