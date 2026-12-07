import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import Header from "../Header/Header";
import ProductCard from "../ProductCard/ProductCard";
import { departments, products } from "../../catalog";

const sorts = {
  recommended: "Recommended",
  low: "Price: low to high",
  high: "Price: high to low",
  discount: "Biggest discount",
};
const tokenize = (value) => value.toLowerCase().replace(/-/g, "").match(/[\p{L}\p{N}]+/gu) ?? [];
const getOptions = (items, field) => [...new Set(items.map((item) => item[field]))].sort();

export default function ProductList() {
  const [params] = useSearchParams();
  const { department } = useParams();
  const query = params.get("q") ?? "";
  return <Catalog key={JSON.stringify([department, query])} department={department} query={query} />;
}

function Catalog({ department, query }) {
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minDiscount, setMinDiscount] = useState("");
  const [sort, setSort] = useState("recommended");
  const available = products.filter((product) => !department || product.department === department);
  const terms = tokenize(query);
  const matches = available.filter((product) => {
    const searchable = tokenize([product.brand, product.description, product.category, departments[product.department]].join(" "));
    return terms.every((term) => searchable.some((word) => word.startsWith(term)));
  });
  const results = matches.filter((product) =>
    (!category || product.category === category) &&
    (!brand || product.brand === brand) &&
    (!maxPrice || product.price <= Number(maxPrice)) &&
    (!minDiscount || product.discount >= Number(minDiscount))
  );

  if (sort === "low") results.sort((a, b) => a.price - b.price);
  if (sort === "high") results.sort((a, b) => b.price - a.price);
  if (sort === "discount") results.sort((a, b) => b.discount - a.discount);

  function clearFilters() {
    setCategory("");
    setBrand("");
    setMaxPrice("");
    setMinDiscount("");
  }

  return (
    <>
      <Header />
      <main className="store-page">
        <Link className="store-back" to="/">Home</Link>
        <div className="catalog-heading">
          <div>
            <h1>{query ? "Results for “" + query + "”" : departments[department] ?? "Shop all"}</h1>
            <p role="status">{results.length} {results.length === 1 ? "item" : "items"}</p>
          </div>
          <label>Sort by
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              {Object.entries(sorts).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
            </select>
          </label>
        </div>
        <div className="catalog-layout">
          {matches.length > 0 && (
            <aside className="catalog-filters" aria-label="Product filters">
              <div className="filter-heading">
                <h2>Filters</h2>
                <button type="button" onClick={clearFilters}>Clear all</button>
              </div>
              <div className="filter-fields">
                <label>Category
                  <select value={category} onChange={(event) => setCategory(event.target.value)}>
                    <option value="">All categories</option>
                    {getOptions(matches, "category").map((name) => <option key={name}>{name}</option>)}
                  </select>
                </label>
                <label>Brand
                  <select value={brand} onChange={(event) => setBrand(event.target.value)}>
                    <option value="">All brands</option>
                    {getOptions(matches, "brand").map((name) => <option key={name}>{name}</option>)}
                  </select>
                </label>
                <label>Maximum price (₹)
                  <input type="number" min="0" placeholder="Any price" value={maxPrice}
                    onChange={(event) => setMaxPrice(event.target.value)} />
                </label>
                <label>Minimum discount
                  <select value={minDiscount} onChange={(event) => setMinDiscount(event.target.value)}>
                    <option value="">Any discount</option>
                    {[10, 20, 30, 40, 50].map((value) => <option key={value} value={value}>{value}%</option>)}
                  </select>
                </label>
              </div>
            </aside>
          )}
          {results.length > 0 ? (
            <div className="product-grid">
              {results.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="store-empty">
              <h2>{available.length ? "No matching products" : "This department is currently empty"}</h2>
              {matches.length > 0
                ? <button className="store-button" onClick={clearFilters}>Clear filters</button>
                : <Link className="store-button" to="/product-list">Browse all products</Link>}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
