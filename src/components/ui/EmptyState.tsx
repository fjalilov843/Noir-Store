import Btn from "./Btn";
import Eyebrow from "./Eyebrow";

type EmptyProps = {
  onClear?: () => void;
  text?: string;
  title?: string;
  eyebrow?: string;
};

const EmptyState = ({ eyebrow, text, title, onClear }: EmptyProps) => {
  return (
    <div className="noir-container">
      <div className="bg-surface border-line mt-8 flex flex-col items-center justify-center gap-4 border px-6 py-24 text-center sm:py-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="mt-4 text-5xl font-bold text-white">{title}</h3>
        <p className="text-muted mt-2 mb-2 max-w-[420px] text-lg">{text}</p>
        {onClear && (
          <Btn variant="secondary" onClick={onClear}>
            Clear filters
          </Btn>
        )}
      </div>
    </div>
  );
};

export default EmptyState;

