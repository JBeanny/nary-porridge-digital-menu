import type { Text } from "@/data/menu";

/** Khmer and English together, e.g. "ត្រីខ / Braised fish". */
export function Bilingual({ text }: { text: Text }) {
  return (
    <>
      <span lang="km">{text.km}</span> / <span lang="en">{text.en}</span>
    </>
  );
}
