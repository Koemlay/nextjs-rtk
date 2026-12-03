import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export type Product = {
  uuid: string;
  name: string;
  description: string;
  stockQuantity: number;
  priceOut: number;
  discount: number;
  thumbnail: string | null;
  images: string[];
  warranty: string;
  availability: boolean;
  category: { uuid: string; name: string } | null;
  supplier: { uuid: string; name: string } | null;
  brand: { uuid: string; name: string } | null;
  computerSpec?: {
    processor?: string;
    ram?: string;
    storage?: string;
    gpu?: string;
    os?: string;
  };
};

export type ProductsQueryArgs = { page?: number; size?: number };
export type ProductsResponse = {
  content: Product[];
  totalPages: number;
  totalElements: number;
  numberOfElements: number;
  size: number;
  number: number;
};

export const ecommerceApi = createApi({
  reducerPath: "ecommerceApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL ?? "https://ishop.cheat.casa/api/v1",
  }),
  endpoints: (builder) => ({
    getAllProducts: builder.query<ProductsResponse, ProductsQueryArgs | void>({
      query: (args) => {
        const { page = 0, size = 1000 } = args ?? {};
        return { url: "/products", params: { page, size } };
      },
    }),
    getSingleProductById: builder.query<Product, string>({
      query: (uuid) => ({ url: `/products/${uuid}` }),
    }),
  }),
});

export const { useGetAllProductsQuery, useGetSingleProductByIdQuery } =
  ecommerceApi;