import ProductLabel from "../components/Products/ProductLabel";
import ProductList from "../components/Products/ProductList";
import ProductTool from "../components/Products/ProductToll";
import Reveal from "../components/ui/Reveval";

const Products = () => {
  return (
    <div>
      <Reveal direction="up" distance={20} duration={600}>
        <ProductLabel />
      </Reveal>

      <Reveal direction="up" distance={16} delay={80} duration={500}>
        <ProductTool />
      </Reveal>

      <Reveal direction="up" distance={20} delay={120} duration={600}>
        <ProductList />
      </Reveal>
    </div>
  );
};

export default Products;
