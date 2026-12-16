import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { useGridColumns } from "../src/hooks/gridColumns.ts";
import { composeGridItems } from "../src/lib/composeGirdItems.ts";

const products = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  title: `Product ${index + 1}`,
  price: 10,
  description: "",
  category: "",
  image: "",
  rating: { rate: 5, count: 1 },
}));

const slot = {
  id: "banner",
  type: "banner",
  insertAfterRow: 2,
  content: { title: "Title", description: "Description" },
};

function slotIndex(items, id = slot.id) {
  return items.findIndex((item) => item.kind === "slot" && item.slot.id === id);
}

test("inserts after the specified complete product row at each column count", () => {
  for (const columns of [1, 2, 3, 4]) {
    const items = composeGridItems(products, [slot], columns);
    assert.equal(slotIndex(items), 2 * columns);
    assert.deepEqual(
      items.filter((item) => item.kind === "product").map((item) => item.product),
      products,
    );
  }
});

test("withholds slots for unknown columns and incomplete rows", () => {
  assert.equal(slotIndex(composeGridItems(products, [slot], null)), -1);
  assert.equal(slotIndex(composeGridItems(products.slice(0, 7), [slot], 4)), -1);
  assert.equal(slotIndex(composeGridItems(products.slice(0, 8), [slot], 4)), 8);
});

test("preserves configuration order for slots after the same row", () => {
  const second = { ...slot, id: "second" };
  const earlier = { ...slot, id: "earlier", insertAfterRow: 1 };
  const items = composeGridItems(products, [slot, second, earlier], 2);
  assert.equal(slotIndex(items, earlier.id), 2);
  assert.equal(slotIndex(items), 5);
  assert.equal(slotIndex(items, second.id), 6);
});

test("rejects invalid column counts and row positions", () => {
  for (const columns of [0, -1, 1.5, NaN, Infinity]) {
    assert.throws(() => composeGridItems(products, [slot], columns), RangeError);
  }
  for (const insertAfterRow of [0, -1, 1.5, NaN, Infinity]) {
    assert.throws(
      () => composeGridItems(products, [{ ...slot, insertAfterRow }], 2),
      RangeError,
    );
  }
});

test("renders without window and defers the column count on the server", () => {
  function Columns() {
    return createElement("span", null, String(useGridColumns()));
  }

  assert.equal(renderToString(createElement(Columns)), "<span>null</span>");
});
