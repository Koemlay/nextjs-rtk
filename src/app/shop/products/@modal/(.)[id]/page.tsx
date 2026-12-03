import ProductDetailsModal from "@/src/components/rtk/ProductDetailsModal";

export default async function ProductModalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProductDetailsModal id={id} />;
}
