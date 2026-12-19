import { ArrowRight } from "lucide-react";
import Eyebrow from "../components/ui/Eyebrow";
import Btn from "../components/ui/Btn";

const About = () => {
  return (
    <div className="noir-container flex flex-col gap-10 py-16 sm:gap-12 sm:py-20 lg:gap-16 lg:py-24">
      {/* Hero */}
      <div className="border-line flex flex-col gap-4 border-b pb-10 sm:pb-12 lg:pb-16">
        <Eyebrow>ABOUT NOIR</Eyebrow>
        <h1
          className="font-heading leading-heading tracking-heading font-bold text-white"
          style={{ fontSize: "clamp(48px, 7vw, 76px)" }}
        >
          Hi, we&apos;re Noir<span className="text-lime">.</span>
        </h1>
        <p className="text-muted max-w-xl text-lg">
          A small team that loves things made well. We pick every piece
          ourselves, and we only sell what we&apos;d happily keep at home.
        </p>
      </div>

      {/* Story + metrics */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <Eyebrow>HOW IT STARTED</Eyebrow>
          <p className="text-text-light text-lg leading-relaxed">
            Noir began with a frustration. We kept looking for a good lamp, a
            solid shelf, a simple mug, and kept finding things that looked great
            in photos and fell apart in real life.
          </p>
          <p className="text-md text-muted leading-relaxed">
            So we started doing the searching for you. We visit workshops, talk
            to the people who make things, and test pieces in our own homes
            before they ever reach the shop. If we wouldn&apos;t use it, you
            won&apos;t find it here.
          </p>
          <p className="text-md text-muted leading-relaxed">
            Eight years later we&apos;re still small, still picky, and still
            answering every message ourselves.
          </p>
        </div>

        <div className="border-line grid grid-cols-2 gap-6 border-l pl-6 sm:gap-8 sm:pl-10">
          <div className="flex flex-col gap-1">
            <span className="font-heading tracking-heading text-3xl font-bold text-white">
              120+
            </span>
            <span className="tracking-label text-muted text-sm uppercase">
              Pieces we love
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-heading tracking-heading text-3xl font-bold text-white">
              12
            </span>
            <span className="tracking-label text-muted text-sm uppercase">
              Makers we know by name
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-heading tracking-heading text-3xl font-bold text-white">
              8 yrs
            </span>
            <span className="tracking-label text-muted text-sm uppercase">
              And still learning
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-heading tracking-heading text-3xl font-bold text-white">
              1
            </span>
            <span className="tracking-label text-muted text-sm uppercase">
              Real person on every reply
            </span>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="border-line flex flex-col gap-8 border-t pt-10 sm:pt-12">
        <Eyebrow>WHAT WE CARE ABOUT</Eyebrow>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-heading tracking-heading text-xl font-semibold text-white">
              Honest materials
            </span>
            <p className="text-md text-muted leading-relaxed">
              Real wood, metal, glass and fabric. Things that get better with
              wear, not worse.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-heading tracking-heading text-xl font-semibold text-white">
              Made to last
            </span>
            <p className="text-md text-muted leading-relaxed">
              We skip trends. A good piece should still feel right in ten years,
              long after the fashion has moved on.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-heading tracking-heading text-xl font-semibold text-white">
              Meant to be used
            </span>
            <p className="text-md text-muted leading-relaxed">
              Pretty is nice, but your things should work every day. If
              it&apos;s not comfortable to live with, it&apos;s not for us.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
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
    </div>
  );
};

export default About;
