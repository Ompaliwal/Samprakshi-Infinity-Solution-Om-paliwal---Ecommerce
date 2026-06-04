import ProductList from "../components/ProductList";

const Products = () => {
  return (
    <div className="pt-10">

      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-5xl font-bold mb-4">
          All Products
        </h1>

        <p className="text-slate-500 mb-10">
          Browse our complete collection
        </p>

      </div>

      <ProductList />

    </div>
  );
};

export default Products;