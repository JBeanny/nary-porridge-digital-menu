import Image from "next/image";
import type { MenuItem } from "@/data/menu";
import { shop } from "@/data/shop";
import { Bilingual } from "./bilingual";

export function Price({ khr, className = "" }: { khr?: number; className?: string }) {
  if (khr === undefined) return null;
  return (
    <span className={`flex flex-wrap gap-x-2 font-semibold text-primary tabular-nums ${className}`}>
      <span>${(khr / shop.khrPerUsd).toFixed(2)}</span>
      <span>KHR {khr.toLocaleString("en-US")}</span>
    </span>
  );
}

export function ItemCard({ item, eager }: { item: MenuItem; eager?: boolean }) {
  return (
    <article className="h-full overflow-hidden rounded-lg bg-white shadow-md">
      <div className="relative aspect-square">
        <Image src={item.image} alt={`${item.name.km} / ${item.name.en}`} fill sizes="(min-width: 1024px) 488px, 50vw" loading={eager ? "eager" : "lazy"} className="object-cover" />
        <span className="absolute top-0 left-0 rounded-br-lg bg-primary px-2.5 py-1 text-sm font-bold text-white tabular-nums sm:px-4 sm:py-1.5 sm:text-lg">
          {item.id}
        </span>
        {item.badge && (
          <span className="absolute top-2 right-2 rounded-md bg-accent px-2 py-1 text-xs font-semibold text-ink">
            <Bilingual text={item.badge} />
          </span>
        )}
      </div>
      <div className="px-3 pt-2 pb-3">
        <h3 className="text-sm leading-relaxed font-bold wrap-break-word"><Bilingual text={item.name} /></h3>
        <Price khr={item.khr} className="pt-1 text-xs" />
      </div>
    </article>
  );
}
