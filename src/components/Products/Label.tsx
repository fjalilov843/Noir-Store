import Eyebrow from "../ui/Eyebrow";

const ProductLabel = () => {
  return (
    <div className="noir-container py-16 sm:py-20">
      <Eyebrow>THE NOIR COLLECTION</Eyebrow>
      <br />
      <br />

      <h2 className="mt-4 mb-2 max-w-[450px] text-[clamp(48px,8vw,100px)] leading-[0.5] font-bold text-white">
        Find your{" "}
        <span className="text-lime leading-normal font-bold">everyday.</span>
      </h2>

      <p className="text-muted max-w-[480px] text-lg">
        Useful things, beautifully considered. Explore the full edit.
      </p>
    </div>
  );
};

export default ProductLabel;
