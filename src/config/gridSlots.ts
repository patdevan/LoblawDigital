import type { RichSlotConfig } from "../types/plp";

export const gridSlots: RichSlotConfig[] = [
  {
    id: "featured-promotion",
    type: "banner",
    insertAfterRow: 2,
    content: {
      title: "Discover something new",
      description: "Explore our collection of products.",
    },
  },
];

export default gridSlots;
