import { useProductsCrud } from "../../hooks/useProductCrud";
import ProductForm from "./Form";
import { toFormValues } from "../../schema/productSchema";
import Eyebrow from "../ui/Eyebrow";
import { useTranslation } from "react-i18next";
import Btn from "../ui/Btn";
import { Plus } from "lucide-react";

const LabelAdmin = () => {
  const crud = useProductsCrud();
  const { t } = useTranslation("admin");

  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <Eyebrow>
          {t("label.eyebrow", { defaultValue: "NOIR / CONTROL ROOM" })}
        </Eyebrow>

        <h3 className="font-heading leading-heading mt-4 text-[clamp(48px,7vw,76px)] font-bold tracking-tight">
          {t("label.dashboard", { defaultValue: "Dashboard" })}
          <span className="text-lime">.</span>
        </h3>

        <p className="text-muted mt-2 font-sans text-lg tracking-normal">
          {t("label.subtitle", {
            defaultValue: "Manage your collection and keep things in order.",
          })}
        </p>
      </div>

      <Btn
        onClick={crud.openAdd}
        icon={<Plus className="size-4" />}
        className="w-full sm:w-auto"
      >
        {t("label.add", { defaultValue: "Add" })}
      </Btn>

      {crud.formTarget && (
        <ProductForm
          initialValues={
            crud.formTarget === "add"
              ? undefined
              : toFormValues(crud.formTarget)
          }
          onClose={crud.closeForm}
          onSubmit={crud.submitForm}
          isPending={crud.isFormPending}
          serverError={crud.formError}
        />
      )}
    </div>
  );
};

export default LabelAdmin;
