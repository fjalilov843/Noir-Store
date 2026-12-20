import { ArrowRight } from "lucide-react";
import Btn from "../ui/Btn";

const AboutCTA = () => {
  return (
    <div className="border-line flex flex-col items-start gap-6 border-t pt-10 sm:flex-row sm:items-center sm:justify-between sm:pt-12">
      <h2
        className="font-heading leading-heading tracking-heading font-bold text-white"
        style={{ fontSize: "clamp(28px, 4vw, 39px)" }}
      >
        Come have a look around<span className="text-lime">.</span>
      </h2>

      <Btn variant="lime" to="/products" icon={<ArrowRight size={16} />}>
        Browse the collection
      </Btn>
    </div>
  );
};

export default AboutCTA;