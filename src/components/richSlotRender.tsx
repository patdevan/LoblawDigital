import type { ComponentType } from "react";
import type { RichSlotConfig } from "../types/plp";
import { RichSlotBanner } from "./richSlotBanner";
import { SectionHeader } from "./sectionHeader";

const slotComponents: Record<
  RichSlotConfig["type"],
  ComponentType<{ content: RichSlotConfig["content"] }>
> = {
  banner: RichSlotBanner,
  sectionHeader: SectionHeader,
};

export function RichSlotRender({ slot }: { slot: RichSlotConfig }) {
  const Component = slotComponents[slot.type];

  return (
    <div className="col-span-full">
      <Component content={slot.content} />
    </div>
  );
}
