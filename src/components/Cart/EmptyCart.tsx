import { ArrowRight } from "lucide-react";
import Btn from "../ui/Btn";

const EmptyCart = () => {
  return (
    <div className="border-line bg-surface flex flex-col items-center justify-center border-1 px-6 py-16 text-center sm:px-10 sm:py-20 lg:py-24">
      <span className="text-muted-dark text-6xl font-semibold">N.</span>
      <h2
        className="leading-heading tracking-heading mt-4 max-w-2xl text-5xl font-semibold text-white sm:mt-6"
        style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
      >
        Your bag is taking a breather.
      </h2>
      <p className="text-md text-muted mt-3 mb-6 max-w-md sm:mt-4 sm:mb-8">
        Good things are waiting to be found.
      </p>
      <Btn variant="lime" icon={<ArrowRight />} to="/products">
        Explore the collection
      </Btn>
    </div>
  );
};

export default EmptyCart;
