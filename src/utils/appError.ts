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
  code?: string;
  raw?: unknown;
};

type ApiErrorBody = {
  detail?: unknown;
  message?: string;
  error?: string;
  msg?: string;
  code?: string;
};

const DEFAULT_MESSAGE = "Something went wrong";

const STATUS_MAP: Record<
  number,
  { kind: AppErrorKind; key: string; message: string }
> = {
  400: { kind: "validation", key: "errors.badRequest", message: "Bad request" },
  401: {
    kind: "unauthorized",
    key: "errors.unauthorized",
    message: "Unauthorized",
  },
  403: { kind: "forbidden", key: "errors.forbidden", message: "Forbidden" },
  404: { kind: "notFound", key: "errors.notFound", message: "Not found" },
  405: {
    kind: "unknown",
    key: "errors.methodNotAllowed",
    message: "Method not allowed",
  },
  409: { kind: "conflict", key: "errors.conflict", message: "Conflict" },
  422: {
    kind: "validation",
    key: "errors.validation",
    message: "Validation error",
  },
  429: {
    kind: "rateLimit",
    key: "errors.rateLimit",
    message: "Too many requests",
  },
};

function getBody(error: unknown): ApiErrorBody | undefined {
  if (!axios.isAxiosError(error)) return undefined;
  const data = error.response?.data;
  if (data && typeof data === "object") return data as ApiErrorBody;
  return undefined;
}

function bodyText(body?: ApiErrorBody): string | undefined {
  if (!body) return undefined;

  if (typeof body.message === "string" && body.message.trim())
    return body.message.trim();
  if (typeof body.error === "string" && body.error.trim())
    return body.error.trim();
  if (typeof body.msg === "string" && body.msg.trim()) return body.msg.trim();
  if (typeof body.detail === "string" && body.detail.trim())
    return body.detail.trim();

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
  const candidates = [body.code, body.detail, body.error];
  for (const c of candidates) {
    if (typeof c === "string" && /^[A-Z0-9_]+$/.test(c)) return c;
  }
  return undefined;
}

function mapStatus(status: number): {
  kind: AppErrorKind;
  key: string;
  message: string;
} {
  if (STATUS_MAP[status]) return STATUS_MAP[status];
  if (status >= 500 && status <= 599) {
    return { kind: "server", key: "errors.server", message: "Server error" };
  }
  return { kind: "unknown", key: "errors.unknown", message: "Unknown error" };
}

export function toAppError(error: unknown): AppError {
  if (!axios.isAxiosError(error)) {
    return {
      kind: "unknown",
      key: "errors.unknown",
      message:
        error instanceof Error && error.message
          ? error.message
          : DEFAULT_MESSAGE,
      raw: error,
    };
  }

  if (error.code === "ERR_CANCELED") {
    return {
      kind: "canceled",
      key: "errors.canceled",
      message: "Request canceled",
      raw: error,
    };
  }

  if (!error.response) {
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return {
        kind: "timeout",
        key: "errors.timeout",
        message: "Request timed out",
        raw: error,
      };
    }
    return {
      kind: "network",
      key: "errors.network",
      message: "No connection",
      raw: error,
    };
  }

  const status = error.response.status;
  const mapped = mapStatus(status);
  const body = getBody(error);

  const code = bodyCode(body);
  const key = code ? `errors.${code}` : mapped.key;

  const message =
    bodyText(body) ||
    (typeof error.message === "string" && error.message) ||
    mapped.message ||
    "Request failed";

  return {
    kind: mapped.kind,
    status,
    key,
    message,
    code,
    raw: error,
  };
}
