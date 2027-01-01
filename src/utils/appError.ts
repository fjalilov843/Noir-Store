import axios from "axios";

export type AppErrorKind =
  | "network"
  | "timeout"
  | "canceled"
  | "unauthorized"
  | "forbidden"
  | "notFound"
  | "conflict"
  | "validation"
  | "rateLimit"
  | "server"
  | "unknown";

export type AppError = {
  kind: AppErrorKind;
  status?: number;
  key: string;
  message: string;
};

type ApiErrorBody = {
  detail?: unknown;
  message?: string;
  error?: string;
  msg?: string;
};

function getBody(error: unknown): ApiErrorBody | undefined {
  if (!axios.isAxiosError(error)) return undefined;
  const data = error.response?.data;
  if (data && typeof data === "object") return data as ApiErrorBody;
  return undefined;
}

function bodyText(body?: ApiErrorBody): string | undefined {
  if (!body) return undefined;
  if (typeof body.message === "string" && body.message) return body.message;
  if (typeof body.error === "string" && body.error) return body.error;
  if (typeof body.msg === "string" && body.msg) return body.msg;

  if (typeof body.detail === "string" && body.detail) return body.detail;

  if (Array.isArray(body.detail)) {
    const parts = body.detail
      .map((d) => {
        if (d && typeof d === "object" && "msg" in d) {
          const m = (d as { msg?: unknown }).msg;
          return typeof m === "string" ? m : undefined;
        }
        return typeof d === "string" ? d : undefined;
      })
      .filter((x): x is string => Boolean(x));

    if (parts.length) return parts.join(", ");
  }

  return undefined;
}

function bodyCode(body?: ApiErrorBody): string | undefined {
  if (!body) return undefined;
  if (typeof body.detail === "string" && /^[A-Z0-9_]+$/.test(body.detail)) {
    return body.detail;
  }
  return undefined;
}

function mapStatus(status: number): { kind: AppErrorKind; key: string } {
  if (status === 400) return { kind: "validation", key: "errors.badRequest" };
  if (status === 401)
    return { kind: "unauthorized", key: "errors.unauthorized" };
  if (status === 403) return { kind: "forbidden", key: "errors.forbidden" };
  if (status === 404) return { kind: "notFound", key: "errors.notFound" };
  if (status === 405)
    return { kind: "unknown", key: "errors.methodNotAllowed" };
  if (status === 409) return { kind: "conflict", key: "errors.conflict" };
  if (status === 422) return { kind: "validation", key: "errors.validation" };
  if (status === 429) return { kind: "rateLimit", key: "errors.rateLimit" };
  if (status >= 500 && status <= 599)
    return { kind: "server", key: "errors.server" };
  return { kind: "unknown", key: "errors.unknown" };
}

export function toAppError(error: unknown): AppError {
  if (!axios.isAxiosError(error)) {
    return {
      kind: "unknown",
      key: "errors.unknown",
      message: "Something went wrong",
    };
  }

  if (error.code === "ERR_CANCELED") {
    return {
      kind: "canceled",
      key: "errors.canceled",
      message: "Request canceled",
    };
  }

  if (!error.response) {
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return {
        kind: "timeout",
        key: "errors.timeout",
        message: "Request timed out",
      };
    }
    return { kind: "network", key: "errors.network", message: "No connection" };
  }

  const status = error.response.status;
  const mapped = mapStatus(status);
  const body = getBody(error);

  const code = bodyCode(body);
  const key = code ? `errors.${code}` : mapped.key;

  const message =
    bodyText(body) ||
    (typeof error.message === "string" && error.message) ||
    "Request failed";

  return {
    kind: mapped.kind,
    status,
    key,
    message,
  };
}
