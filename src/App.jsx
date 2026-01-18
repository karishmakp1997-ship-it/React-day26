import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Helmet } from "react-helmet";


let ssgCache = null;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

/*
HOME PAGE (ONE SCREEN)
*/
function Home() {
  const [ssrBlogs, setSsrBlogs] = useState([]);
  const [ssgProducts, setSsgProducts] = useState([]);
  const [error, setError] = useState(null);

  /* ================= SSR ================= */
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then(res => res.json())
      .then(data => setSsrBlogs(data))
      .catch(() => setError("SSR API Failed"));
  }, []);

  /* ================= SSG ================= */
  useEffect(() => {
    if (!ssgCache) {
      fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
        .then(res => res.json())
        .then(data => {
          ssgCache = data; // cache
          setSsgProducts(data);
        });
    } else {
      setSsgProducts(ssgCache);
    }
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      {/* SEO */}
      <Helmet>
        <title>React SSR & SSG Task</title>
        <meta name="description" content="SSR and SSG concepts using React JS" />
      </Helmet>

      <h1>**React SSR & SSG – Task</h1>

      {/* INTRO */}
      <section>
        <h2> What is SSR & SSG?</h2>
        <p><b>SSR:</b> Data fetched on every page load</p>
        <p><b>SSG:</b> Data fetched once and reused</p>
      </section>

      <hr />

      {/* SSR MINI PROJECT */}
      <section>
        <h2>🟢 Mini Project 1: Blog Listing (SSR)</h2>
        <p>Fetched every time page loads</p>

        {ssrBlogs.map(blog => (
          <div key={blog.id}>• {blog.title}</div>
        ))}
      </section>

      <hr />

      {/* SSG MINI PROJECT */}
      <section>
        <h2>🔵 Mini Project 2: Product Catalog (SSG)</h2>
        <p>Fetched once & cached</p>

        {ssgProducts.map(product => (
          <div key={product.id}>• {product.title}</div>
        ))}
      </section>

      <hr />

      {/* USER PROFILE */}
      <section>
        <h2>* Mini Project 3: User Profile (SSR)</h2>
        <p>User data always fresh (SSR concept)</p>
      </section>

      <hr />

      {/* NEWS WEBSITE */}
      <section>
        <h2>📰 Mini Project 4: News Website</h2>
        <p>Home → SSG | Article → SSR</p>
      </section>

      <hr />

      {/* COMPARISON */}
      <section>
        <h2>**SSR vs SSG</h2>
        <ul>
          <li>SSR → Fresh data, slower</li>
          <li>SSG → Cached, super fast</li>
          <li>SEO → Good with Helmet</li>
        </ul>
      </section>

      <hr />

      {/* NAVIGATION */}
      <section>
        <h2>🔗 Client Side Navigation</h2>
        <Link to="/">Home</Link>
      </section>

      <hr />

      {/* ERROR HANDLING */}
      {error && (
        <section style={{ color: "red" }}>
          <h2>Error</h2>
          {error}
        </section>
      )}
    </div>
  );
}

export default App;
