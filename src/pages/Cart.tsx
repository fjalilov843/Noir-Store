import LabelCart from "../components/Cart/LabelCart";
import ProductList from "../components/Cart/ProductList";
import CartBtns from "../components/Cart/CartBtns";
import { useCart } from "../hooks/useCart";
import EmptyCart from "../components/Cart/EmptyCart";

const Cart = () => {
  const { items } = useCart();
  return (
    <div className="noir-container flex flex-col gap-8 py-16  sm:py-20 ">
      <LabelCart />
      {items.length === 0 || !items ? <EmptyCart /> : <ProductList />}
      <CartBtns />
    </div>
  );
};

export default Cart;
