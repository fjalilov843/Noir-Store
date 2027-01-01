import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";
import { decodeToken } from "../utils/decodeToken";

type Props = { children: ReactNode };

export default function AdminRoute({ children }: Props) {
  const token = useAppSelector((s) => s.auth.token);

  if (!token) return <Navigate to="/login" replace />;

  const role = decodeToken(token)?.role;
  if (role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
