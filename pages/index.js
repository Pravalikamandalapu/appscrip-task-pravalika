import Head from 'next/head'
import { useState } from "react";
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'

export default function Home({ products: initialProducts }) {
  const [sortOpen, setSortOpen] = useState(false);
  const [sortOption, setSortOption] = useState("RECOMMENDED");
  const [products, setProducts] = useState(initialProducts || []);
  const [filterVisible, setFilterVisible] = useState(true);

  const sortOptions = [
    "RECOMMENDED",
    "NEWEST FIRST",
    "POPULAR",
    "PRICE : HIGH TO LOW",
    "PRICE : LOW TO HIGH",
  ];

  const handleSortSelect = (option) => {
    setSortOption(option);
    setSortOpen(false);

    let sorted = [...products];
    if (option === "PRICE : HIGH TO LOW") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (option === "PRICE : LOW TO HIGH") {
      sorted.sort((a, b) => a.price - b.price);
    } else {
      sorted = initialProducts;
    }
    setProducts(sorted);
  };

  return (
    <>
      <Head>
        <title>Product Listing Page | Appscrip Task</title>
        <meta
          name="description"
          content="Product Listing Page built as per Figma design using Next.js"
        />
      </Head>

      <Header />

      <main className="container page-main">
        <section className="page-hero">
          <h1>DISCOVER OUR PRODUCTS</h1>
          <p className="lead">
            Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
            scelerisque. Dolor integer scelerisque nibh amet mi ut elementum
            dolor.
          </p>
          <hr className="divider" />
        </section>

        {/* ✅ Controls Section */}
        <div className="controls">
          <div className="items-count">{products.length} ITEMS</div>

          <button
            className="filter-toggle"
            onClick={() => setFilterVisible(!filterVisible)}
          >
            <span className="arrow">{filterVisible ? "‹" : "›"}</span>
            {filterVisible ? " HIDE FILTER" : " SHOW FILTER"}
          </button>

          <div
            className="sort"
            onClick={() => setSortOpen((prev) => !prev)}
          >
            {sortOption} ▾
            {sortOpen && (
              <ul className="sort-dropdown">
                {sortOptions.map((opt) => (
                  <li
                    key={opt}
                    onClick={() => handleSortSelect(opt)}
                    className={opt === sortOption ? "active" : ""}
                  >
                    {opt}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* ✅ Page Layout */}
        <div className="layout">
          {filterVisible && (
            <aside className="sidebar-area">
              <Sidebar />
            </aside>
          )}

          <section className="grid-area">
            <div className="products-grid" aria-label="Products">
              {products.length > 0 ? (
                products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))
              ) : (
                <p>No products available</p>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />

      <style jsx>{`
        .page-hero {
          text-align: center;
          margin: 40px 0;
        }
        .page-hero h1 {
          font-weight: 600;
          letter-spacing: 1px;
          font-size: 28px;
          margin-bottom: 10px;
        }
        .page-hero .lead {
          color: #444;
          font-size: 14px;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }
        .divider {
          border: none;
          border-top: 1px solid #e5e5e5;
          margin: 30px 0;
        }
        .controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 20px;
          margin-bottom: 20px;
          font-size: 13px;
          position: relative;
        }
        .items-count {
          font-weight: 600;
        }
        .filter-toggle {
          background: none;
          border: none;
          color: #777;
          font-size: 13px;
          cursor: pointer;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 4px;
          text-transform: uppercase;
        }
        .filter-toggle:hover {
          color: #000;
        }
        .arrow {
          font-size: 12px;
        }
        .sort {
          position: relative;
          font-weight: 600;
          cursor: pointer;
          user-select: none;
        }
        .sort-dropdown {
          position: absolute;
          right: 0;
          background: #fff;
          border: 1px solid #ddd;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          list-style: none;
          margin: 6px 0 0;
          padding: 8px 0;
          width: 220px;
          z-index: 1000;
        }
        .sort-dropdown li {
          padding: 8px 16px;
          font-size: 13px;
          color: #333;
          cursor: pointer;
        }
        .sort-dropdown li:hover {
          background: #f5f5f5;
        }
        .sort-dropdown li.active {
          font-weight: 600;
          color: #000;
          position: relative;
        }
        .sort-dropdown li.active::before {
          content: "✔";
          position: absolute;
          left: 8px;
          font-size: 12px;
        }
        .layout {
          display: grid;
          grid-template-columns: ${filterVisible ? "250px 1fr" : "1fr"};
          gap: 20px;
          padding: 0 20px;
          transition: all 0.3s ease;
        }
        .sidebar-area {
          border-right: 1px solid #eee;
          padding-right: 15px;
        }
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
        }
        @media (max-width: 768px) {
          .layout {
            grid-template-columns: 1fr;
          }
          .sidebar-area {
            border-right: none;
          }
        }
      `}</style>
    </>
  );
}

// ✅ SSR Product Fetch
export async function getServerSideProps() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();
    return { props: { products } };
  } catch (error) {
    console.error("Error fetching products:", error);
    return { props: { products: [] } };
  }
}
