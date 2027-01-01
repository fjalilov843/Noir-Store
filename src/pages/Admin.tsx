import InfoAdmin from "../components/Admin/InfoAdmin";
import LabelAdmin from "../components/Admin/LabelAdmin";
import ListProduct from "../components/Admin/ListProduct";
import ProductTool from "../components/ui/ProductToll";

const Admin = () => {
  return (
    <div className="noir-container flex flex-col gap-[clamp(20px,3vw,32px)] py-[clamp(20px,3vw,32px)] py-[clamp(32px,5vw,56px)]">
      <LabelAdmin />
      <InfoAdmin />
      <ProductTool />
      <ListProduct />
    </div>
  );
};

export default Admin;
