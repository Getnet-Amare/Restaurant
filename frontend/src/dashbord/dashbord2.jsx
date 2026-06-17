import { useEffect, useState } from "react";
import Contact from "../Components/contact";
import About from "../About";
import "../style/banner.css";
import { useTranslation } from "react-i18next";

function Home() {
  const { t } = useTranslation();

  const banners = [
    "/banner.png",
    "/banner6.jpg",
    "/banner2.png",
    "/banner 5.jpg",
    "/banner3.png",
    "/banner4.png",
    "/banner7.jpeg",
  ];

  const [current, setCurrent] = useState(0);

  // change banner every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [banners.length]);

  return (
    <div className="home-container">
      <h2 className="title">Welcome to Maraki Restaurant</h2>

      <p className="slogan">Delicious Food, Fresh Ingredients, Fast Delivery</p>

      {/* ✅ SLIDESHOW BANNER */}
      <div className="banner-slider">
        {banners.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`banner-${index}`}
            className={index === current ? "active" : "inactive"}
          />
        ))}
      </div>

      <div className="addinfo">
        <div className="stats">
          <div>
            <h2>5000+</h2>
            <p>Happy Customers</p>
          </div>

          <div>
            <h2>50+</h2>
            <p>Food Items</p>
          </div>

          <div>
            <h2>10+</h2>
            <p>Years Experience</p>
          </div>
        </div>

        <div className="why-us">
          <h3>Why Choose Maraki?</h3>
          <ul>
            <li>🍕 Fresh Ingredients</li>
            <li>🚚 Fast Delivery</li>
            <li>👨‍🍳 Professional Chefs</li>
            <li>💰 Affordable Prices</li>
          </ul>
        </div>
      </div>

      <section id="about">
        <About />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </div>
  );
}

export default Home;
