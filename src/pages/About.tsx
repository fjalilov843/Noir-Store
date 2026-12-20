import AboutCTA from "../components/About/AboutCTA";
import AboutHero from "../components/About/AboutHero";
import AboutStory from "../components/About/AboutStory";
import AboutValues from "../components/About/AboutValues";
import Reveal from "../components/ui/Reveval";

const About = () => {
  return (
    <div className="noir-container flex flex-col gap-10 py-16 sm:gap-12 sm:py-20 lg:gap-16 lg:py-24">
      <Reveal direction="up" distance={20} duration={600}>
        <AboutHero />
      </Reveal>

      <Reveal direction="up" distance={20} delay={80} duration={600}>
        <AboutStory />
      </Reveal>

      <Reveal direction="up" distance={20} delay={120} duration={600}>
        <AboutValues />
      </Reveal>

      <Reveal direction="up" distance={20} delay={160} duration={600}>
        <AboutCTA />
      </Reveal>
    </div>
  );
};

export default About;
