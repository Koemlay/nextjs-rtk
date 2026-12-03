"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useGetAllProductsQuery,
} from "@/src/redux/service/ecommerce";

type SortKey = "name" | "category" | "brand" | "priceOut" | "stockQuantity";
type SortDirection = "asc" | "desc";

export default function ProductsPage() {
  const { data, isLoading, isError } = useGetAllProductsQuery({
    page: 0,
    size: 1000,
  });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const categories = useMemo(() => {
    if (!data) return [];
    return Array.from(
      new Set(
        data.content
          .map((product) => product.category?.name)
          .filter((name): name is string => Boolean(name)),
      ),
    ).sort();
  }, [data]);

  const filteredProducts = useMemo(() => {
    if (!data) return [];
    const searchText = search.trim().toLowerCase();

    const filtered = data.content.filter((product) => {
      const matchesSearch =
        !searchText ||
        product.name.toLowerCase().includes(searchText) ||
        product.description.toLowerCase().includes(searchText) ||
        product.brand?.name?.toLowerCase().includes(searchText);
      const matchesCategory =
        category === "all" || product.category?.name === category;
      const matchesStatus =
        status === "all" ||
        (status === "available" ? product.availability : !product.availability);

      return matchesSearch && matchesCategory && matchesStatus;
    });

    return [...filtered].sort((a, b) => {
      let first: string | number = "";
      let second: string | number = "";

      if (sortKey === "category") {
        first = a.category?.name ?? "";
        second = b.category?.name ?? "";
      } else if (sortKey === "brand") {
        first = a.brand?.name ?? "";
        second = b.brand?.name ?? "";
      } else {
        first = a[sortKey];
        second = b[sortKey];
      }

      const comparison =
        typeof first === "number" && typeof second === "number"
          ? first - second
          : String(first).localeCompare(String(second));

      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [data, search, category, status, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  useEffect(() => {
    setPage(1);
  }, [search, category, status, pageSize]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  }

  function sortIcon(key: SortKey) {
    if (sortKey !== key) return "↕";
    return sortDirection === "asc" ? "↑" : "↓";
  }

  function clearFilters() {
    setSearch("");
    setCategory("all");
    setStatus("all");
  }

  if (isLoading) {
    return (
      <main className="flex min-h-[400px] items-center justify-center p-6">
        <p className="text-muted-foreground">Loading products...</p>
      </main>
    );
  }

  if (isError || !data) {
    return (
      <main className="flex min-h-[400px] items-center justify-center p-6">
        <p className="text-destructive">Failed to load products.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Products</h1>
        <p className="text-sm text-muted-foreground">
          {filteredProducts.length} of {data.totalElements} products
        </p>
      </div>

      <div className="mb-4 grid gap-3 rounded-md border p-4 sm:grid-cols-2 lg:grid-cols-[minmax(220px,1fr)_180px_180px_140px]">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search name, description, or brand..."
          className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-ring"
        />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none"
        >
          <option value="all">All categories</option>
          {categories.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none"
        >
          <option value="all">All statuses</option>
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>
        <button
          type="button"
          onClick={clearFilters}
          className="h-10 rounded-md border px-3 text-sm font-medium hover:bg-muted"
        >
          Clear filters
        </button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <button type="button" onClick={() => handleSort("name")}>
                  Product {sortIcon("name")}
                </button>
              </TableHead>
              <TableHead>
                <button type="button" onClick={() => handleSort("category")}>
                  Category {sortIcon("category")}
                </button>
              </TableHead>
              <TableHead>
                <button type="button" onClick={() => handleSort("brand")}>
                  Brand {sortIcon("brand")}
                </button>
              </TableHead>
              <TableHead>
                <button type="button" onClick={() => handleSort("priceOut")}>
                  Price {sortIcon("priceOut")}
                </button>
              </TableHead>
              <TableHead>
                <button type="button" onClick={() => handleSort("stockQuantity")}>
                  Stock {sortIcon("stockQuantity")}
                </button>
              </TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedProducts.map((product) => (
              <TableRow key={product.uuid}>
                <TableCell>
                  <Link
                    href={`/shop/products/${product.uuid}`}
                    className="flex min-w-[260px] items-center gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {product.thumbnail ? (
                      <img
                        src={product.thumbnail}
                        alt={product.name}
                        className="h-12 w-12 rounded-md object-cover"
                      />
                    ) : (
                      <div className="h-12 w-12 rounded-md bg-muted" />
                    )}
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="max-w-[360px] truncate text-xs text-muted-foreground">
                        {product.description}
                      </p>
                    </div>
                  </Link>
                </TableCell>
                <TableCell>{product.category?.name ?? "-"}</TableCell>
                <TableCell>{product.brand?.name ?? "-"}</TableCell>
                <TableCell>
                  ${product.priceOut.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </TableCell>
                <TableCell>{product.stockQuantity}</TableCell>
                <TableCell>
                  {product.availability ? "Available" : "Unavailable"}
                </TableCell>
              </TableRow>
            ))}
            {paginatedProducts.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No products found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm">
          <span>Rows per page</span>
          <select
            value={pageSize}
            onChange={(event) => setPageSize(Number(event.target.value))}
            className="h-9 rounded-md border border-input bg-background px-2"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            className="h-9 rounded-md border px-3 text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
            className="h-9 rounded-md border px-3 text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </main>
  );
}