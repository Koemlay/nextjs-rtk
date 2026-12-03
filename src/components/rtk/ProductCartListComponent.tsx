"use client"
import { useGetAllProductsQuery } from "@/src/redux/service/ecommerce";


export default function ProductCartListComponentRTK() {

  // const cart = useAppSelector(state => state.cart);
  // call the generatehook from rtk query
  // data, isLoading, error
  const { data, isLoading, isError } = useGetAllProductsQuery({
    page: 0,
    size: 1000,
  });

  if (isLoading) return <h1>Loading ... </h1>
  if (isError || !data) return <h1>Error....</h1>

  console.log(`===> data: `, data.content)

  return (
    <section className="w-[650px] h-[700px] relative dark:bg-[#0A2025]">
      <div className="bg-white flex flex-col h-full absolute right-0 p-10 w-[450px]">
        
      </div>
    </section>
  )
}