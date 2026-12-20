import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export type AccordionItem = {
  id: number;
  title: string;
  content: string;
};

type ProductAccordionProps = {
  items: AccordionItem[];
};

const Accordion = ({ items }: ProductAccordionProps) => {
  const [openIds, setOpenIds] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id)
        ? prev.filter((openId) => openId !== id)
        : [...prev, id],
    );
  };

  if (!items.length) return null;

  return (
    <div className="mt-10 flex flex-col">
      {items.map((el, index) => {
        const isOpen = openIds.includes(el.id);
        const isLast = index === items.length - 1;

        return (
          <div
            key={el.id}
            className={`border-line border-t ${isLast ? "border-b" : ""}`}
          >
            <button
              type="button"
              onClick={() => toggleItem(el.id)}
              aria-expanded={isOpen}
              className="text-text-light hover:text-lime ease-smooth text-md flex w-full cursor-pointer items-center justify-between py-4 text-left transition-colors duration-300"
            >
              <span className="flex items-center gap-4">
                <span className="text-muted text-sm">
                  {String(el.id).padStart(2, "0")}
                </span>
                {el.title}
              </span>

              <span
                className={`ease-smooth transition-transform duration-300 ${
                  isOpen ? "rotate-180" : "rotate-0"
                }`}
              >
                {isOpen ? (
                  <Minus size={16} strokeWidth={1.6} />
                ) : (
                  <Plus size={16} strokeWidth={1.6} />
                )}
              </span>
            </button>

            <div
              className={`ease-smooth grid transition-all duration-300 ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-muted text-md pb-4 leading-relaxed">
                  {el.content}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
