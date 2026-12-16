"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "../types/plp";

interface ProductCardProps {
  product: Product;
}

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function ProductCard({ product }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="relative aspect-square bg-white p-6">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, (min-width: 40rem) 50vw, 100vw"
          className="object-contain p-6"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="capitalize">{product.category}</span>
          <span>#{product.id}</span>
        </div>
        <h3 className="line-clamp-2 font-semibold text-slate-900">
          {product.title}
        </h3>
        <p className="text-lg font-bold text-slate-900">
          {priceFormatter.format(product.price)}
        </p>
        <p className="text-sm text-slate-600">
          <span aria-hidden="true" className="text-amber-500">&#9733; </span>
          <span>{product.rating.rate} out of 5</span>
          <span> ({product.rating.count} reviews)</span>
        </p>
        <button
          type="button"
          onClick={() => setAdded(true)}
          className="mt-auto rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          {added ? "Added" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
