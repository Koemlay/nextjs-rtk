import ProductCartComponent from "@/src/components/cart/ProductCartComponent";
import ProductListComponent from "@/src/components/cart/ProductListComponent";

export default function CounterPage() {
  return (
    <div className="container flex gap-3 mx-auto ">
    <ProductCartComponent/>

    <ProductListComponent/>
    </div>
  )
}
