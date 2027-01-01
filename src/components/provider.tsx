import Image from "next/image";
import { telLink } from "@/data/shop";
import { Bilingual } from "./bilingual";
import { PhoneIcon, TelegramIcon } from "./icons";

const provider = { name: "Buon18", site: "https://buon18.com", telegram: "buon18", phone: "076 418 4185" };

const link = "flex h-11 items-center justify-center gap-2 rounded-full border border-primary text-sm font-semibold text-primary";

/** Credit and contact for the company that provides this menu. */
export function Provider() {
  return (
    <footer className="px-4 pt-6 pb-10">
      <div className="mx-auto max-w-sm rounded-xl border border-black/10 bg-white p-3 shadow-md">
        <a href={provider.site} target="_blank" rel="noopener" className="flex items-center gap-3 rounded-lg">
          <Image src="/provider.png" alt="" width={48} height={48} className="rounded-lg" />
          <span>
            <span className="block text-xs text-muted">
              <Bilingual text={{ km: "ម៉ឺនុយឌីជីថលដោយ", en: "Digital menu by" }} />
            </span>
            <span className="block font-bold">{provider.name}</span>
          </span>
        </a>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <a href={`https://t.me/${provider.telegram}`} target="_blank" rel="noreferrer" aria-label={`Telegram @${provider.telegram}`} className={link}>
            <TelegramIcon /> @{provider.telegram}
          </a>
          <a href={telLink(provider.phone)} aria-label={`ហៅ / Call ${provider.phone}`} className={`${link} tabular-nums`}>
            <PhoneIcon /> {provider.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
