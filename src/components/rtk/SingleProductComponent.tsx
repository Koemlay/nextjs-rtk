"use client";

import { useGetSingleProductByIdQuery } from "@/src/redux/service/ecommerce";

type ProductIdType = {
  id: string;
};

export default function SingleProductCardComponentRTK({ id }: ProductIdType) {
  const { data, isLoading, isError } = useGetSingleProductByIdQuery(id);

  if (isLoading) return <h1>Loading ...</h1>;
  if (isError || !data) return <h1>Error....</h1>;

  return (
    <div className="space-y-5 pr-8">
      {data.thumbnail && (
        <img
          src={data.thumbnail}
          alt={data.name}
          className="h-64 w-full rounded-md bg-muted object-contain"
        />
      )}
      <div>
        <h1 className="text-2xl font-semibold">{data.name}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{data.description}</p>
      </div>
      <dl className="grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-muted-foreground">Price</dt>
          <dd className="font-medium">
            ${data.priceOut.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Discount</dt>
          <dd className="font-medium">{data.discount}%</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Category</dt>
          <dd className="font-medium">{data.category?.name ?? "-"}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Brand</dt>
          <dd className="font-medium">{data.brand?.name ?? "-"}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Stock</dt>
          <dd className="font-medium">{data.stockQuantity}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Availability</dt>
          <dd className="font-medium">
            {data.availability ? "Available" : "Unavailable"}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-sm text-muted-foreground">Warranty</dt>
          <dd className="font-medium">{data.warranty || "-"}</dd>
        </div>
      </dl>
    </div>
  );
}
