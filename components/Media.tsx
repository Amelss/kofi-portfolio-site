import Image from "next/image";
import type { ImageAsset } from "@/types/contentful";

const RATIO: Record<string, string> = {
  "32": "3 / 2",
  "23": "2 / 3",
  "11": "1 / 1",
  "169": "16 / 9",
  "45": "4 / 5",
  "34": "3 / 4",
};

/**
 * Art-directed media frame. Renders a Contentful image (next/image, fill) or
 * a bone placeholder box when the asset is missing — so layouts hold their
 * shape before real content lands.
 */
export default function Media({
  asset,
  ratio = "32",
  tag,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
  rounded = false,
}: {
  asset?: ImageAsset | null;
  ratio?: keyof typeof RATIO | string;
  tag?: string;
  sizes?: string;
  className?: string;
  rounded?: boolean;
}) {
  return (
    <div
      className={`media ${rounded ? "rounded-xl" : ""} ${className}`}
      style={{ aspectRatio: RATIO[ratio] ?? ratio }}
    >
      {tag && (
        <span className="pill absolute left-3 top-3 z-10 text-[0.7rem]">
          {tag}
        </span>
      )}
      {asset ? (
        <Image
          src={asset.url}
          alt={asset.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 hover:scale-105"
        />
      ) : null}
    </div>
  );
}
