import { ArrowRight } from "lucide-react";
import Btn from "../ui/Btn";
import Eyebrow from "../ui/Eyebrow";

const EmptyPage = () => {
  return (
    <div className="border-line mt-6 flex flex-col items-start gap-4 border-t pt-10 sm:mt-8 sm:gap-5 sm:pt-12 lg:mt-10">
      <Eyebrow>NOTHING TO CHECK OUT</Eyebrow>
      <h2
        className="font-heading leading-heading tracking-heading text-7xl font-bold text-white"
        style={{ fontSize: "clamp(36px, 5vw, 48px)" }}
      >
        Your bag is empty<span className="text-lime">.</span>
      </h2>
      <p className="text-muted max-w-md text-lg">
        Add something from the collection before proceeding to checkout.
      </p>
      <Btn
        variant="lime"
        to="/products"
        icon={<ArrowRight size={16} />}
        className="mt-2 w-full sm:w-auto"
      >
        Explore the collection
      </Btn>
    </div>
  );
};

export default EmptyPage;
