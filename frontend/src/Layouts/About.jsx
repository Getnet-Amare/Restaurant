import "./style/about.css";
import "./style/back.css";

function About() {
  return (
    <div className="about-container">
      <h2>About Maraki Restaurant</h2>

      <p>
        Welcome to <b>Maraki Restaurant</b>, where we serve delicious food made
        with fresh ingredients and love. Our mission is to provide customers
        with high-quality meals, fast service, and a warm dining experience.
      </p>

      <p>
        About Our Restaurant Welcome to Maraki Restaurant, where great food,
        excellent service, and a warm atmosphere come together to create an
        unforgettable dining experience. We are dedicated to serving delicious,
        freshly prepared meals made from high-quality ingredients. Our menu
        offers a variety of local and international dishes, carefully crafted to
        satisfy every taste. Whether you are enjoying a family dinner, a casual
        lunch, or a special celebration, our friendly staff is committed to
        making your visit enjoyable and memorable. At Maraki Restaurant,
        customer satisfaction is our top priority. We strive to provide
        exceptional hospitality, comfortable seating, and efficient service for
        dine-in, takeaway, and delivery orders. Thank you for choosing Maraki
        Restaurant. We look forward to serving you and making every meal a
        delightful experience.
      </p>

      <div className="about-boxes">
        <div className="box">
          <h3>🍽️ Quality Food</h3>
          <p>We use fresh and natural ingredients every day.</p>
        </div>

        <div className="box">
          <h3>🚀 Fast Service</h3>
          <p>Quick delivery and friendly customer support.</p>
        </div>

        <div className="box">
          <h3>⭐ Best Experience</h3>
          <p>We make sure every customer is satisfied.</p>
        </div>
      </div>
      {/* <div className="back">
        <a href="header2">Back </a>
      </div> */}
    </div>
  );
}

export default About;
