import Image from "next/image";
import { shop } from "@/data/shop";

export function Banner() {
  return (
    <div className="p-4">
      <div className="flex aspect-video overflow-hidden rounded-lg bg-primary-dark text-white">
        <div className="flex min-w-0 flex-1 flex-col justify-center px-[4%]">
          <p className="text-xl leading-snug font-bold sm:text-5xl sm:leading-snug">{shop.name}</p>
          <p className="text-sm font-semibold sm:mt-2 sm:text-3xl sm:leading-snug">{shop.location}</p>
          <p className="mt-2 text-xs font-semibold text-accent sm:mt-5 sm:text-xl">
            <span className="block">{shop.hours.km}</span>
            <span lang="en" className="block">{shop.hours.en}</span>
          </p>
        </div>
        <div className="relative aspect-square h-full shrink-0">
          <Image src={shop.photo} alt="Nary Porridge shop front behind Sorya Mall, Phnom Penh" fill loading="eager" sizes="(min-width: 1024px) 558px, 54vw" className="object-cover" />
        </div>
      </div>
    </div>
  );
}
