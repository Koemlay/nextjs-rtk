"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import SingleProductCardComponent from "@/src/components/rtk/SingleProductComponent";

export default function ProductDetailsModal({ id }: { id: string }) {
  const router = useRouter();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") router.back();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) router.back();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Product details"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-background p-6 shadow-xl"
      >
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Close product details"
          className="absolute right-4 top-4 rounded-md px-3 py-1 text-xl text-muted-foreground hover:bg-muted"
        >
          ×
        </button>
        <SingleProductCardComponent id={id} />
      </section>
    </div>
  );
}
