import type { RichSlotConfig } from "../types/plp";

export function SectionHeader({ content }: { content: RichSlotConfig["content"] }) {
  return (
    <section className="border-b border-slate-200 py-4">
      <h2 className="text-2xl font-bold text-slate-900">{content.title}</h2>
      <p className="mt-1 text-sm text-slate-600 sm:text-base">
        {content.description}
      </p>
    </section>
  );
}
