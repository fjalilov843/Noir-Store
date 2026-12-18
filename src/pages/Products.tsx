import ProductLabel from "../components/Products/Label";
import ProductList from "../components/Products/ListProduct";
import ProductTool from "../components/Products/ToolBar";

const Products = () => {
  return (
    <div>
      <ProductLabel />
      <ProductTool />
      <ProductList />
    </div>
  );
};

export default Products;
