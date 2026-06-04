import { useEffect, useState } from "react";

import API from "../services/api";

import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";
import Loading from "./Loading";

const ProductList = () => {
  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const fetchProducts =
    async () => {
      try {
        setLoading(true);

        const res =
          await API.get(
            "/products"
          );

        console.log(
          "Products:",
          res.data
        );

        setProducts(
          res.data
        );
      } catch (err) {
        console.error(err);

        setError(
          "Failed to load products"
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts =
    products.filter((product) =>
      product.name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  if (loading)
    return <Loading />;

  if (error)
    return (
      <div className="text-center py-20 text-red-500 text-lg">
        {error}
      </div>
    );

  return (
    <section
      id="products"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
    >
      {/* Heading */}

      <div className="text-center mb-12">

        <h2 className="text-4xl md:text-5xl font-bold text-slate-900">

          Featured Products

        </h2>

        <p className="text-slate-500 mt-3">
          Discover our latest collection
        </p>

      </div>

      {/* Search */}

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {/* Empty State */}

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">

          <h3 className="text-2xl font-semibold text-slate-700">
            No Products Found
          </h3>

          <p className="text-slate-500 mt-2">
            Try another search term
          </p>

        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

          {filteredProducts.map(
            (product) => (
              <ProductCard
                key={
                  product._id
                }
                product={
                  product
                }
              />
            )
          )}

        </div>
      )}
    </section>
  );
};

export default ProductList;