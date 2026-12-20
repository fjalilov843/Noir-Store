import Eyebrow from "../ui/Eyebrow";

const metrics = [
  { value: "120+", label: "Pieces we love" },
  { value: "12", label: "Makers we know by name" },
  { value: "8 yrs", label: "And still learning" },
  { value: "1", label: "Real person on every reply" },
];

const AboutStory = () => {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="flex flex-col gap-6">
        <Eyebrow>HOW IT STARTED</Eyebrow>

        <p className="text-text-light text-lg leading-relaxed">
          Noir began with a frustration. We kept looking for a good lamp, a solid
          shelf, a simple mug, and kept finding things that looked great in
          photos and fell apart in real life.
        </p>

        <p className="text-md text-muted leading-relaxed">
          So we started doing the searching for you. We visit workshops, talk to
          the people who make things, and test pieces in our own homes before
          they ever reach the shop. If we wouldn&apos;t use it, you won&apos;t
          find it here.
        </p>

        <p className="text-md text-muted leading-relaxed">
          Eight years later we&apos;re still small, still picky, and still
          answering every message ourselves.
        </p>
      </div>

      <div className="border-line grid grid-cols-2 gap-6 border-l pl-6 sm:gap-8 sm:pl-10">
        {metrics.map((m) => (
          <div key={m.label} className="flex flex-col gap-1">
            <span className="font-heading tracking-heading text-3xl font-bold text-white">
              {m.value}
            </span>
            <span className="tracking-label text-muted text-sm uppercase">
              {m.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutStory;