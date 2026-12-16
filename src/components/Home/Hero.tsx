import { ArrowRight, MoveDownRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "../Toast";

const Hero = () => {

  const bgGradient = `linear-gradient(
              90deg,
              rgba(10, 12, 10, 0.9) 0%,
              rgba(10, 12, 10, 0.54) 48%,
              rgba(10, 12, 10, 0.08) 100%
            ),
            linear-gradient(0deg, rgba(10, 12, 10, 0.45), transparent 50%),
            url("https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=2000&q=90")
              center 52% / cover`;
  return (
    <section className="relative min-h-[70vh] w-full overflow-hidden sm:min-h-[80vh]">
      {/* BACKGROUND */}
      <div
        className="absolute inset-0"
        style={{
          background: bgGradient,
        }}
      />

      {/* CONTENT */}
      <div className="noir-container relative z-10 flex min-h-[70vh] flex-col pt-6 pb-5 sm:min-h-[80vh] sm:pt-10 sm:pb-8">
        {/* TOP */}
        <div className="flex items-start justify-between gap-4 sm:items-center">
          <p className="text-text-light tracking-label flex items-center gap-3 uppercase">
            <span className="bg-lime shadow-lime inline-block h-[7px] w-[7px] shrink-0 rounded-full" />
            <span className="text-base">CURATED GOODS FOR MODERN LIVING</span>
          </p>

          <p className="text-muted tracking-label hidden uppercase sm:block">
            <span className="text-base">EST. 2024</span>
          </p>
        </div>

        {/* CENTER */}
        <div className="flex flex-1 flex-col justify-center gap-8 py-8 sm:gap-10 sm:py-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[720px]">
            <h1 className="font-heading tracking-display sm:text-display-xl mt-8 text-8xl leading-tight text-white sm:mt-[100px]">
              Less, but <br />
              <span className="text-lime">better.</span>
            </h1>

            <p className="text-text-light mt-6 max-w-[360px] text-xl leading-relaxed sm:mt-8">
              Thoughtful objects. Considered design. A little more meaning in
              the everyday.
            </p>
          </div>

          <Link
            to="/products"
            className="bg-lime text-lime-dark hover:bg-lime-hover ease-smooth inline-flex w-full cursor-pointer items-center justify-center gap-3 px-6 py-4 text-lg font-semibold shadow-[0_0_24px_rgba(213,255,63,0.18)] transition-all duration-300 hover:gap-4 sm:w-fit sm:shrink-0 sm:justify-start"
          >
            Explore collection
            <ArrowRight size={18} strokeWidth={1.8} />
          </Link>
        </div>

        {/* BOTTOM */}
        <div className="border-border-hover text-text-light tracking-label flex items-center justify-between border-t pt-5 uppercase">
          <p className="text-base">01 / 03</p>

          <p className="flex items-center gap-2 text-base">
            SCROLL TO DISCOVER
            <MoveDownRight size={16} strokeWidth={1.5} />
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
