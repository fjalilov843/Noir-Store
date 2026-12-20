import { Loader } from "lucide-react";
import { useTranslation } from "react-i18next";

type LoadingProps = {
  text?: string;
};

const LoadingState = ({ text }: LoadingProps) => {
  const { t } = useTranslation("ui");

  return (
    <div className="noir-container flex items-center justify-center gap-3 py-16">
      <p className="text-muted text-md tracking-label uppercase">
        {text ?? t("loadingState.text")}
      </p>
      <Loader className="text-lime animate-spin" size={20} />
    </div>
  );
};

export default LoadingState;
