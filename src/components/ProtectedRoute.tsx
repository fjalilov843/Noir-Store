import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";
import { useToast } from "./Toast";
import { useTranslation } from "react-i18next";

export default function ProtectedRoute() {
  const token = useAppSelector((s) => s.auth.token);
  const toast = useToast();
  const { t } = useTranslation();
  if (!token) {
    toast.info(t("errors.noAccess"));
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
