import Eyebrow from "../ui/Eyebrow";

const BelieveSection = () => {
  return (
    <div className="noir-container border-line mb-[20px] flex flex-col items-start justify-between gap-6 border-b py-20 sm:py-28 md:flex-row md:items-start md:gap-8 lg:gap-16">
      <Eyebrow>THE NOIR POINT OF VIEW</Eyebrow>

      <p className="max-w-[760px] text-6xl text-white">
        We believe the things you live with should do more than fill a space.
        They should <span className="text-lime">earn their place.</span>
      </p>

      <span className="text-muted hidden shrink-0 text-6xl md:block">N.</span>
    </div>
  );
};

export default BelieveSection;
