"use client";

import { useState } from "react";
import products from "@/data/products";
import ProductCard from "@/components/ProductCard";

const categories = ["All", "Men's", "Women's", "Kid's"];

type PriceKey = "all" | "low" | "mid" | "high";

const priceRanges: Record<PriceKey, { label: string; min: number; max: number }> = {
  all: { label: "All", min: 0, max: Infinity },
  low: { label: "Under Rs. 1,000", min: 0, max: 999 },
  mid: { label: "Rs. 1,000 – 3,000", min: 1000, max: 3000 },
  high: { label: "Above Rs. 3,000", min: 3001, max: Infinity },
};

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState<PriceKey>("all");

  const range = priceRanges[price];
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || p.category === category) &&
      p.price >= range.min &&
      p.price <= range.max
  );

  return (
    <>
      <section className="banner">
        <h1>Premium Collection</h1>
        <p>
          Find the perfect items for your lifestyle with our carefully curated
          selection of top quality products.
        </p>
      </section>

      <section className="shop">
        <aside className="sidebar">
          <input
            className="search"
            placeholder="Search Your Item"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="filter-title">Category</div>
          {categories.map((c) => (
            <button
              key={c}
              className={category === c ? "cat-btn selected" : "cat-btn"}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}

          <div className="filter-title">Price Range</div>
          <select
            className="price-select"
            value={price}
            onChange={(e) => setPrice(e.target.value as PriceKey)}
          >
            {(Object.keys(priceRanges) as PriceKey[]).map((key) => (
              <option key={key} value={key}>{priceRanges[key].label}</option>
            ))}
          </select>
        </aside>

        <div className="products-area">
          <h2 className="products-heading">
            Our <span>Products</span>
          </h2>

          {filtered.length === 0 ? (
            <p className="empty">No products found</p>
          ) : (
            <div className="grid">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}