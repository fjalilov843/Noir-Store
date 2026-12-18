import BelieveSection from "../components/Home/BelieveSection";
import DiscoverCollection from "../components/Home/DiscoverCollection";
import FooterHome from "../components/Home/FooterHome";
import Hero from "../components/Home/Hero";
import ProductsList from "../components/Home/ProductsList";

const Home = () => {
  return (
    <div>
      <Hero />
      <BelieveSection />
      <ProductsList />
      <DiscoverCollection />
      <FooterHome />
    </div>
  );
};

export default Home;
