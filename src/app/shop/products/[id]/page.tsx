import SingleProductCardComponent from "@/src/components/rtk/SingleProductComponent";

export default async function SingleProductPage({
  params
}: {
  params: Promise<{ id: string }>
}) {

  const { id } = await params;

  return (
    <SingleProductCardComponent id={id}/>
  )
}