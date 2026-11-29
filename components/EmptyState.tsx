import { isContentfulConfigured } from "@/lib/contentful";

/**
 * Placeholder shown when a collection is empty — either because Contentful
 * isn't connected yet, or because no entries of this type exist.
 */
export default function EmptyState({ type }: { type: string }) {
  return (
    <div className="grid place-items-center border border-dashed border-line px-6 py-24 text-center">
      <p className="h3">No {type} entries yet</p>
      <p className="muted mt-2 max-w-[42ch]">
        {isContentfulConfigured
          ? `Add "${type}" entries in Contentful and they'll appear here, ordered by the "order" field.`
          : "Connect Contentful (.env.local) to load content. This grid fills automatically once entries exist."}
      </p>
    </div>
  );
}
