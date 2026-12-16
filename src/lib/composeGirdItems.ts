import type { GridItem, Product, RichSlotConfig } from "../types/plp";

export function composeGridItems(
  products: readonly Product[],
  slots: readonly RichSlotConfig[],
  columns: number | null,
): GridItem[] {
  if (columns !== null && (!Number.isSafeInteger(columns) || columns < 1)) {
    throw new RangeError("Grid columns must be a positive safe integer or null");
  }

  const slotsByProductCount = new Map<number, RichSlotConfig[]>();

  for (const slot of slots) {
    if (!Number.isSafeInteger(slot.insertAfterRow) || slot.insertAfterRow < 1) {
      throw new RangeError("Slot insertAfterRow must be a positive safe integer");
    }

    // Unknown viewport or incomplete rows cannot have a slot inserted yet.
    if (columns === null || slot.insertAfterRow > Math.floor(products.length / columns)) {
      continue;
    }

    const productCount = slot.insertAfterRow * columns;
    const slotsAtPosition = slotsByProductCount.get(productCount);
    if (slotsAtPosition) {
      slotsAtPosition.push(slot);
    } else {
      slotsByProductCount.set(productCount, [slot]);
    }
  }

  const items: GridItem[] = [];
  products.forEach((product, index) => {
    items.push({ kind: "product", product });
    const slotsAfterProduct = slotsByProductCount.get(index + 1);
    if (slotsAfterProduct) {
      for (const slot of slotsAfterProduct) {
        items.push({ kind: "slot", slot });
      }
    }
  });

  return items;
}
