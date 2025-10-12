import { useEffect } from "react";
import { Button } from "@material-tailwind/react";
import { MdOutlineShoppingCart } from "react-icons/md";
import { Link } from "react-router-dom";
import CartComponent from "./cartcomp";
import { useCartStore } from "../stores/cartStore";

const CartPage = () => {
  useEffect(() => {
    // Scroll to the top of the page when the component mounts
    window.scrollTo(0, 0);
  }, []);
  // const { cartItems } = useCart();
  const cartItems = useCartStore((store) => store.cartItems);
  if (cartItems.length === 0) {
    return (
      <div className="w-full h-dvh md:h-[70dvh] bg-gray-300 flex flex-col gap-y-8 items-center justify-center">
        <MdOutlineShoppingCart size={32} />
        <h1 className="text-3xl font-thin font-sans">Cart is empty</h1>
        <p className="w-[80%] mx-auto text-gray-800 text-center text-xl font-meduim leading-tight">
          Add items to your cart this page is for checkout
        </p>
        <Link to={"/productPage"}>
          <Button
            placeholder={undefined}
            onPointerEnterCapture={undefined}
            onPointerLeaveCapture={undefined}
            className="bg-[#8c2643] text-white capitalize"
            onResize={undefined}
            onResizeCapture={undefined}
          >
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }
  return (
    <div>
      <CartComponent />
    </div>
  );
};

export default CartPage;
