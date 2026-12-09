function About() {
  return (
    <div className="container page narrow">
      <h1>About us</h1>
      <p className="lead">
        Brick &amp; Basil opened on Main Street in 2020 with one wood-fired oven and
        four pizzas on the menu.
      </p>
      <img className="about-img" src="images/oven.jpg" alt="The wood-fired oven at Brick and Basil" />
      <p>
        Our dough is made every morning from flour, water, salt and yeast, and rests
        for 24 hours. The oven runs at around 400°C, so a pizza bakes in about
        90 seconds.
      </p>
      <p>
        We built this website so customers can see the menu, order online and follow
        their order until it reaches them.
      </p>

      <dl className="facts">
        <div>
          <dt>Opened</dt>
          <dd>2020</dd>
        </div>
        <div>
          <dt>Oven</dt>
          <dd>Wood-fired, around 400°C</dd>
        </div>
        <div>
          <dt>Seats</dt>
          <dd>30 inside</dd>
        </div>
      </dl>
    </div>
  );
}

export default About;