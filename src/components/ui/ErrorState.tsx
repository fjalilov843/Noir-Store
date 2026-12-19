import Btn from "./Btn";

type ErrorProps = {
  text?: string;
  title?: string;
  onRetry?: () => void;
  error?: unknown;
};

const ErrorState = ({
  error,
  onRetry,
  text = "Something went wrong",
  title = "We couldn't load the products. Check your connection and try again.",
}: ErrorProps) => {
  return (
    <div className="noir-container mt-12 flex flex-col items-center gap-4 py-16 text-center">
      <p className="text-danger max-w-[480px] text-xl">
        {error instanceof Error ? error.message : text}
      </p>

      <p className="text-muted text-md max-w-[420px]">{title}</p>

      <Btn variant="secondary" onClick={onRetry}>
        Try again
      </Btn>
    </div>
  );
};

export default ErrorState;
