import Eyebrow from "../ui/Eyebrow";
import ProductList from "../Products/ListProduct";

const ProductsLabel = () => {
  return (
    <section className="noir-container py-24 sm:py-28">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end md:gap-8">
        <div>
          <Eyebrow>THE EDIT / 001</Eyebrow>
          <h3 className="mt-2 text-[clamp(36px,8vw,60px)] leading-[1.05] tracking-tight text-white">
            Objects of desire.
          </h3>
        </div>

        <p className="text-muted text-md max-w-[360px]">
          A considered collection of essentials, selected for form, function and
          feeling.
        </p>
      </div>

      <ProductList />
    </section>
  );
};

export default ProductsLabel;
