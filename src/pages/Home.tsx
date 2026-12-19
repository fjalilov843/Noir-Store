import BelieveSection from "../components/Home/BelieveSection";
import DiscoverCollection from "../components/Home/DiscoverCollection";
import FooterHome from "../components/Home/FooterHome";
import Hero from "../components/Home/Hero";
import Label from "../components/Home/Label";

const Home = () => {
  return (
    <div>
      <Hero />
      <BelieveSection />
      <Label />
      <DiscoverCollection />
      <FooterHome />
    </div>
  );
};

export default Home;
