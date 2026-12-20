import BelieveSection from "../components/Home/BelieveSection";
import DiscoverCollection from "../components/Home/DiscoverCollection";
import FooterHome from "../components/Home/FooterHome";
import Hero from "../components/Home/Hero";
import Label from "../components/Home/Label";
import Reveal from "../components/ui/Reveval";

const Home = () => {
  return (
    <div>
      <Hero />

      <Reveal direction="up" distance={24} duration={600}>
        <BelieveSection />
      </Reveal>

      <Reveal direction="up" distance={24} delay={80} duration={600}>
        <Label />
      </Reveal>

      <Reveal direction="left" distance={32} duration={700}>
        <DiscoverCollection />
      </Reveal>

      <Reveal direction="up" distance={24} delay={80} duration={600}>
        <FooterHome />
      </Reveal>
    </div>
  );
};

export default Home;
