import { isContentfulConfigured } from "@/lib/contentful";

/**
 * Dev helper: shows a banner until Contentful keys are added to .env.local,
 * so empty pages are self-explanatory. Renders nothing once configured.
 */
export default function ConfigNotice() {
  if (isContentfulConfigured) return null;
  return (
    <div className="border-b border-line bg-vermilion/10 text-ink">
      <div className="wrap py-2.5 text-xs">
        <strong>Contentful not connected.</strong> Copy{" "}
        <code className="rounded bg-ink/10 px-1">.env.example</code> to{" "}
        <code className="rounded bg-ink/10 px-1">.env.local</code> and add your
        space ID + delivery token, then restart the dev server. Pages render
        empty states until then.
      </div>
    </div>
  );
}
