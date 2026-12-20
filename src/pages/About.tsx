import AboutCTA from "../components/About/AboutCTA";
import AboutHero from "../components/About/AboutHero";
import AboutStory from "../components/About/AboutStory";
import AboutValues from "../components/About/AboutValues";

const About = () => {
  return (
    <div className="noir-container flex flex-col gap-10 py-16 sm:gap-12 sm:py-20 lg:gap-16 lg:py-24">
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutCTA />
    </div>
  );
};

export default About;
