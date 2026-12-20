import Eyebrow from "../ui/Eyebrow";

const values = [
  {
    title: "Honest materials",
    text: "Real wood, metal, glass and fabric. Things that get better with wear, not worse.",
  },
  {
    title: "Made to last",
    text: "We skip trends. A good piece should still feel right in ten years, long after the fashion has moved on.",
  },
  {
    title: "Meant to be used",
    text: "Pretty is nice, but your things should work every day. If it's not comfortable to live with, it's not for us.",
  },
];

const AboutValues = () => {
  return (
    <div className="border-line flex flex-col gap-8 border-t pt-10 sm:pt-12">
      <Eyebrow>WHAT WE CARE ABOUT</Eyebrow>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10">
        {values.map((v) => (
          <div key={v.title} className="flex flex-col gap-2">
            <span className="font-heading tracking-heading text-xl font-semibold text-white">
              {v.title}
            </span>
            <p className="text-md text-muted leading-relaxed">{v.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutValues;
