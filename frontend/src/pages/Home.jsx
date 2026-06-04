import MainLayout from "../layouts/MainLayout";

import Hero from "../components/Hero";
import ProductList from "../components/ProductList";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <MainLayout>

      <Hero />

      <ProductList />

    </MainLayout>
  );
};

export default Home;