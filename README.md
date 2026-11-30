# Ex05 Image Carousel
## Date: 30/11/26

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
App.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: Arial, sans-serif;
  background: #faf9f6;
  color: #222;
}

header {
  height: 75px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 8%;
  background: white;
}

.logo {
  font-size: 30px;
  font-family: Georgia, serif;
  letter-spacing: 2px;
}

.logo span,
footer span {
  color: #bd805d;
}

nav {
  display: flex;
  gap: 35px;
}

nav a {
  text-decoration: none;
  color: #333;
  font-size: 14px;
}

nav a:hover {
  color: #bd805d;
}

.nav-btn {
  padding: 11px 22px;
  border: 1px solid #bd805d;
  text-decoration: none;
  color: #333;
}

.carousel {
  height: 580px;
  position: relative;
  overflow: hidden;
  color: white;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  inset: 0;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
}

.carousel-content {
  position: absolute;
  top: 50%;
  left: 10%;
  transform: translateY(-50%);
  max-width: 550px;
}

.eyebrow {
  letter-spacing: 3px;
  font-size: 12px;
  margin-bottom: 20px;
}

.carousel-content h1 {
  font-family: Georgia, serif;
  font-size: 55px;
  margin-bottom: 20px;
}

.carousel-content p {
  font-size: 16px;
  line-height: 1.7;
  margin-bottom: 25px;
}

.shop-btn {
  display: inline-block;
  background: white;
  color: #222;
  padding: 15px 25px;
  text-decoration: none;
  font-size: 14px;
}

.shop-btn:hover {
  background: #bd805d;
  color: white;
}

.controls {
  position: absolute;
  bottom: 30px;
  left: 10%;
  display: flex;
  align-items: center;
  gap: 20px;
}

.controls button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid white;
  background: transparent;
  color: white;
  cursor: pointer;
  font-size: 18px;
}

.controls button:hover {
  background: white;
  color: black;
}

.indicators {
  position: absolute;
  bottom: 45px;
  right: 10%;
  display: flex;
  gap: 10px;
}

.indicators button {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  background: #aaa;
  cursor: pointer;
}

.indicators button.active {
  background: white;
  transform: scale(1.3);
}

.about {
  text-align: center;
  padding: 75px 20px;
}

.about p:first-child {
  color: #bd805d;
  letter-spacing: 3px;
  font-size: 12px;
  margin-bottom: 15px;
}

.about h2 {
  font-family: Georgia, serif;
  font-size: 36px;
  margin-bottom: 15px;
}

.about p:last-child {
  color: #777;
  line-height: 1.8;
}

.collection {
  padding: 40px 9% 80px;
  text-align: center;
}

.collection h2 {
  font-family: Georgia, serif;
  font-size: 35px;
  margin-bottom: 35px;
}

.products {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.product {
  text-align: left;
}

.product img {
  width: 100%;
  height: 300px;
  object-fit: cover;
}

.product h3 {
  margin-top: 15px;
  font-size: 17px;
}

.product p {
  margin-top: 8px;
  color: #bd805d;
}

footer {
  background: #252923;
  color: white;
  text-align: center;
  padding: 40px 20px;
}

footer h2 {
  font-family: Georgia, serif;
  font-size: 30px;
  margin-bottom: 10px;
}

footer p {
  color: #ccc;
  font-size: 13px;
  margin: 12px;
}

footer hr {
  margin: 25px auto;
  width: 80%;
  border: 0;
  border-top: 1px solid #555;
}

footer h4 {
  margin-top: 15px;
}

@media (max-width: 700px) {
  header {
    padding: 0 5%;
  }

  nav {
    gap: 12px;
  }

  nav a {
    font-size: 11px;
  }

  .nav-btn {
    display: none;
  }

  .carousel {
    height: 500px;
  }

  .carousel-content {
    left: 7%;
    right: 7%;
  }

  .carousel-content h1 {
    font-size: 38px;
  }

  .products {
    grid-template-columns: 1fr;
  }

  .product img {
    height: 300px;
  }

  .about h2 {
    font-size: 27px;
  }
}

```
App.jsx

```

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
```

main.jsx

```
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```


## OUTPUT
![alt text](image.png)
![alt text](image-2.png)
![alt text](image-3.png)

## RESULT
The program for creating Image Carousel using React is executed successfully.