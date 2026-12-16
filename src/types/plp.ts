export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface RichSlotConfig {
  id: string;
  type: "banner" | "sectionHeader";
  /** One-based product row after which the slot is displayed. */
  insertAfterRow: number;
  content: {
    title: string;
    description: string;
  };
}

export type GridItem =
  | { kind: "product"; product: Product }
  | { kind: "slot"; slot: RichSlotConfig };
