import { useRef } from "react";
import DeliveryPage from "../components/Checkout/DeliveryPage";
import Dialog from "../components/Checkout/Dialog";
import EmptyPage from "../components/Checkout/EmptyPage";
import Label from "../components/Checkout/Label";
import { useCart } from "../hooks/useCart";

const Checkout = () => {
  const { items } = useCart();

  const dialog = useRef<HTMLDialogElement>(null);
  const openDialog = () => {
    dialog.current?.showModal();
  };

  const isEmpty = items.length === 0 || !items;

  return (
    <div className="noir-container flex flex-col gap-8 py-16 sm:py-20">
      <Label />
      {isEmpty ? <EmptyPage /> : <DeliveryPage openDialog={openDialog} />}
      <Dialog dialog={dialog} />
    </div>
  );
};

export default Checkout;
