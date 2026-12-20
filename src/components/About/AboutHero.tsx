import Eyebrow from "../ui/Eyebrow";

const AboutHero = () => {
  return (
    <div className="border-line flex flex-col gap-4 border-b pb-10 sm:pb-12 lg:pb-16">
      <Eyebrow>ABOUT NOIR</Eyebrow>

      <h1
        className="font-heading leading-heading tracking-heading font-bold text-white"
        style={{ fontSize: "clamp(48px, 7vw, 76px)" }}
      >
        Hi, we&apos;re Noir<span className="text-lime">.</span>
      </h1>

      <p className="text-muted max-w-xl text-lg">
        A small team that loves things made well. We pick every piece ourselves,
        and we only sell what we&apos;d happily keep at home.
      </p>
    </div>
  );
};

export default AboutHero;