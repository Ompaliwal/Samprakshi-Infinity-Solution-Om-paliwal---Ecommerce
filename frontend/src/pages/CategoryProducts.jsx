import { useEffect } from "react";
import { useState } from "react";

import { useParams } from "react-router-dom";

import API from "../services/api";

import ProductCard from "../components/ProductCard";

const CategoryProducts = () => {
  const { categoryName } =
    useParams();

  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    const fetchProducts =
      async () => {
        try {
          setLoading(true);

          const res =
            await API.get(
              "/products"
            );

          const filtered =
            res.data.filter(
              (product) =>
                product.category?.toLowerCase() ===
                categoryName.toLowerCase()
            );

          setProducts(
            filtered
          );
        } catch (err) {
          setError(
            "Failed to fetch products"
          );
        } finally {
          setLoading(false);
        }
      };

    fetchProducts();
  }, [categoryName]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center text-red-500 text-xl">
        {error}
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 py-16">

      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-12">

          <h1 className="text-5xl font-bold text-slate-900">

            {categoryName}

          </h1>

          <p className="mt-3 text-slate-600">

            Explore all {categoryName} products

          </p>

        </div>

        {products.length === 0 ? (
          <div className="text-center py-20">

            <h2 className="text-3xl font-semibold text-slate-700">
              No Products Found
            </h2>

            <p className="mt-3 text-slate-500">
              There are currently no products in this category.
            </p>

          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

            {products.map(
              (product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                />
              )
            )}

          </div>
        )}

      </div>

    </section>
  );
};

export default CategoryProducts;