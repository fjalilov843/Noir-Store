import { toAppError } from "../../utils/appError";
import Btn from "./Btn";
import { useTranslation } from "react-i18next";

type ErrorProps = {
  text?: string;
  title?: string;
  onRetry?: () => void;
  error?: unknown;
};

const ErrorState = ({ error, onRetry, text, title }: ErrorProps) => {
  const { t } = useTranslation("ui");
  const { t: tCommon } = useTranslation();
  const appError = toAppError(error);

  const resolvedText = appError ? tCommon(appError.key) : t("errorState.text");
  const resolvedTitle = title ?? t("errorState.title");

  return (
    <div className="noir-container mt-12 flex flex-col items-center gap-4 py-16 text-center">
      <p className="text-danger max-w-[480px] text-xl">{resolvedText}</p>

      <p className="text-muted text-md max-w-[420px]">{resolvedTitle}</p>

      <Btn variant="secondary" onClick={onRetry}>
        {t("errorState.tryAgain")}
      </Btn>
    </div>
  );
};

export default ErrorState;
