import { Link } from "react-router-dom";

const categories = [
  {
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
  },

  {
    name: "Fashion",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050",
  },

  {
    name: "Furniture",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
  },

  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
  },
];

const Categories = () => {
  return (
    <section className="min-h-screen bg-slate-50 py-16">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h1 className="text-5xl font-bold text-slate-900">
            Shop By Category
          </h1>

          <p className="mt-4 text-slate-600">
            Browse products by category
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {categories.map(
            (category) => (
              <Link
                key={category.name}
                to={`/category/${category.name}`}
                className="group"
              >

                <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">

                  <div className="overflow-hidden">

                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-72 w-full object-cover group-hover:scale-110 transition duration-500"
                    />

                  </div>

                  <div className="p-5">

                    <h2 className="text-2xl font-semibold text-center">
                      {category.name}
                    </h2>

                  </div>

                </div>

              </Link>
            )
          )}

        </div>

      </div>

    </section>
  );
};

export default Categories;