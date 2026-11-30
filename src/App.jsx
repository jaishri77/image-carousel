
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600",
      title: "Make Room for Better Days",
      description: "Discover beautiful collections for everyday living."
    },
    {
      url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600",
      title: "Style That Speaks",
      description: "Explore the latest fashion trends and collections."
    },
    {
      url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600",
      title: "Live Beautifully",
      description: "Find something special for every moment."
    }
  ];

  const [current, setCurrent] = useState(0);

  const nextImage = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const previousImage = () => {
    setCurrent((prev) =>
      (prev - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const interval = setInterval(nextImage, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="website">

      <header>
        <h2 className="logo">LUMA<span>.</span></h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#collection">Collection</a>
          <a href="#about">About</a>
        </nav>

        <a href="#collection" className="nav-btn">Explore</a>
      </header>

      <section className="carousel" id="home">

        <img
          src={images[current].url}
          alt="Fashion collection"
          className="carousel-image"
        />

        <div className="overlay"></div>

        <div className="carousel-content">
          <p className="eyebrow">THE EVERYDAY COLLECTION</p>

          <h1>{images[current].title}</h1>

          <p>{images[current].description}</p>

          <a href="#collection" className="shop-btn">
            Shop Collection →
          </a>
        </div>

        <div className="controls">
          <button onClick={previousImage}>❮</button>

          <span>{current + 1} / {images.length}</span>

          <button onClick={nextImage}>❯</button>
        </div>

        <div className="indicators">
          {images.map((image, index) => (
            <button
              key={index}
              className={current === index ? "active" : ""}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </section>

      <section className="about" id="about">
        <p>WELCOME TO LUMA</p>
        <h2>Good Things, Beautifully Chosen.</h2>
        <p>
          Discover a carefully selected collection of fashion,
          accessories and everyday essentials.
        </p>
      </section>

      <section className="collection" id="collection">
        <h2>Our Popular Collection</h2>

        <div className="products">

          <div className="product">
            <img
              src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600"
              alt="Handbag"
            />
            <h3>Classic Handbag</h3>
            <p>₹1,499</p>
          </div>

          <div className="product">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
              alt="Shoes"
            />
            <h3>Everyday Sneakers</h3>
            <p>₹2,299</p>
          </div>

          <div className="product">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
              alt="Watch"
            />
            <h3>Minimal Watch</h3>
            <p>₹1,899</p>
          </div>

        </div>
      </section>

      <footer>
        <h2>LUMA<span>.</span></h2>
        <p>Designed for everyday living.</p>

        <hr />

        <h4>Designed & Developed by Jayasree T S</h4>
        <p>Register Number: YOUR REGISTER NUMBER</p>

        <p>© 2026 LUMA. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;