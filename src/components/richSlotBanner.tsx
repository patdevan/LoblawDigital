import type { RichSlotConfig } from "../types/plp";

export function RichSlotBanner({ content }: { content: RichSlotConfig["content"] }) {
  return (
    <aside className="rounded-xl bg-slate-900 px-6 py-8 text-white sm:px-8">
      <h2 className="text-2xl font-bold">{content.title}</h2>
      <p className="mt-2 text-sm text-slate-200 sm:text-base">
        {content.description}
      </p>
    </aside>
  );
}
