import { useTranslation } from "react-i18next";
import { useApiStatus } from "../../hooks/useApiStatus";
import { useProducts } from "../../hooks/useProducts";
import { getProducts } from "../../data/products";

const InfoAdmin = () => {
  const { status, latency, recheck } = useApiStatus({
    probe: getProducts,
  });
  const { t } = useTranslation("admin");
  const { data: products } = useProducts();

  const totalProducts = products?.length ?? 0;
  const totalCategories = new Set(products?.map((p) => p.category)).size;

  const statusLabel: Record<typeof status, string> = {
    loading: t("api.loading"),
    online: t("api.online"),
    offline: t("api.offline"),
  };

  const statusColor: Record<typeof status, string> = {
    loading: "text-muted",
    online: "text-lime",
    offline: "text-danger",
  };

  const statusHint =
    status === "loading"
      ? t("api.checking")
      : status === "online"
        ? latency !== null
          ? t("api.latency", { ms: latency })
          : t("api.connected")
        : t("api.unavailable");

  const info = [
    {
      title: t("info.totalProducts"),
      value: String(totalProducts).padStart(2, "0"),
      subtitle: t("info.totalProductsHint"),
      valueClass: "text-white",
    },
    {
      title: t("info.categories"),
      value: String(totalCategories).padStart(2, "0"),
      subtitle: t("info.categoriesHint"),
      valueClass: "text-white",
    },
    {
      title: t("info.apiTitle"),
      value: statusLabel[status],
      subtitle: statusHint,
      valueClass: statusColor[status],
      isApi: true,
    },
  ];

  return (
    <div className="border-line grid w-full grid-cols-1 border sm:grid-cols-2 lg:grid-cols-3">
      {info.map((el) => (
        <div
          key={el.title}
          className="border-line flex flex-col items-start justify-between border-b p-6 last:border-b-0 sm:border-r lg:border-b-0 lg:last:border-r-0 sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r sm:[&:nth-child(2n+1)]:border-b-0"
        >
          <p className="text-muted tracking-label text-sm uppercase">
            {el.title}
          </p>

          <p
            className={`font-heading tracking-wide mt-4 text-4xl ${el.valueClass}`}
          >
            {el.value}
          </p>

          <div className="mt-2 flex w-full items-center justify-between gap-3">
            <p className="text-muted text-base">{el.subtitle}</p>

            {el.isApi && (
              <button
                type="button"
                onClick={recheck}
                disabled={status === "loading"}
                className="text-muted ease-smooth hover:text-lime cursor-pointer text-base transition-colors duration-300 disabled:cursor-default disabled:opacity-50"
              >
                {t("api.retry")}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default InfoAdmin;
