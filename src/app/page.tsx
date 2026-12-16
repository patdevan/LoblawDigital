"use client";

import { useEffect, useRef, useState } from "react";
import { CategoryFilter } from "../components/categoryFilter";
import { ProductCard } from "../components/productCard";
import { RichSlotRender } from "../components/richSlotRender";
import { gridSlots } from "../config/gridSlots";
import { useGridColumns } from "../hooks/gridColumns";
import { getCategories, getProducts } from "../lib/api";
import { composeGridItems } from "../lib/composeGirdItems";
import type { Product } from "../types/plp";

const INITIAL_COUNT = 8;
const PAGE_SIZE = 4;

type CatalogState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; products: Product[]; categories: string[] };

export default function Home() {
  const [catalog, setCatalog] = useState<CatalogState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const columns = useGridColumns();

  useEffect(() => {
    let active = true;

    Promise.all([getProducts(), getCategories()])
      .then(([products, categories]) => {
        if (!active) return;

        const uniqueProducts = Array.from(
          new Map(products.map((product) => [product.id, product])).values(),
        );
        setCatalog({ status: "ready", products: uniqueProducts, categories });
      })
      .catch((error: unknown) => {
        if (!active) return;
        console.error("Could not load the product catalog:", error);
        setCatalog({ status: "error" });
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  const filteredProducts =
    catalog.status === "ready"
      ? catalog.products.filter(
          (product) =>
            selectedCategory === null || product.category === selectedCategory,
        )
      : [];
  const hasMore = visibleCount < filteredProducts.length;
  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const items = composeGridItems(visibleProducts, gridSlots, columns);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!hasMore || !sentinel || typeof IntersectionObserver === "undefined") {
      return;
    }

    let active = true;
    const observer = new IntersectionObserver((entries) => {
      if (active && entries.some((entry) => entry.isIntersecting)) {
        active = false;
        observer.disconnect();
        setVisibleCount((count) => Math.min(count + PAGE_SIZE, filteredProducts.length));
      }
    });
    // Keep the initial batch stable even when the sentinel starts in view.
    const startObserving = () => {
      window.removeEventListener("scroll", startObserving);
      observer.observe(sentinel);
    };
    window.addEventListener("scroll", startObserving, { passive: true });

    return () => {
      active = false;
      window.removeEventListener("scroll", startObserving);
      observer.disconnect();
    };
  }, [filteredProducts.length, hasMore, selectedCategory, visibleCount]);

  function selectCategory(category: string | null) {
    if (category !== selectedCategory) {
      setSelectedCategory(category);
      setVisibleCount(INITIAL_COUNT);
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Products</h1>
        <p className="mt-2 text-slate-600">Explore our collection.</p>
      </header>

      {catalog.status === "loading" && (
        <p role="status" className="text-slate-600">Loading products...</p>
      )}

      {catalog.status === "error" && (
        <div role="alert" className="space-y-3">
          <p className="text-red-700">Could not load products. Please try again.</p>
          <button
            type="button"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            onClick={() => {
              setCatalog({ status: "loading" });
              setAttempt((value) => value + 1);
            }}
          >
            Try again
          </button>
        </div>
      )}

      {catalog.status === "ready" && (
        <>
          <CategoryFilter
            categories={catalog.categories}
            selectedCategory={selectedCategory}
            onSelectCategory={selectCategory}
          />

          {filteredProducts.length === 0 ? (
            <p className="mt-8 text-slate-600">No products found.</p>
          ) : (
            <>
              <p className="my-6 text-sm text-slate-600" aria-live="polite">
                Showing {visibleProducts.length} of {filteredProducts.length} products
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {items.map((item) =>
                  item.kind === "product" ? (
                    <ProductCard key={`product-${item.product.id}`} product={item.product} />
                  ) : (
                    <RichSlotRender key={`slot-${item.slot.id}`} slot={item.slot} />
                  ),
                )}
              </div>
              {hasMore && (
                <div ref={sentinelRef} className="mt-8 flex justify-center">
                  <button
                    type="button"
                    className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                    onClick={() =>
                      setVisibleCount((count) =>
                        Math.min(count + PAGE_SIZE, filteredProducts.length),
                      )
                    }
                  >
                    Load more
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </main>
  );
}
