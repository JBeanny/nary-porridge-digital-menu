import { shop, telegramLink, telLink } from "@/data/shop";
import { Bilingual } from "./bilingual";
import { PhoneIcon, TelegramIcon } from "./icons";
import { Modal } from "./modal";

const button = "flex h-11 items-center justify-center gap-2 rounded-full font-semibold";

export function ContactDialog({ onClose }: { onClose: () => void }) {
  return (
    <Modal labelledBy="contact-title" className="max-w-sm" onClose={onClose}>
      <div className="p-4">
        <h2 id="contact-title" className="pr-12 text-lg leading-10 font-bold">
          <Bilingual text={{ km: "ទំនាក់ទំនង", en: "Contact" }} />
        </h2>
        <ul className="mt-2 divide-y divide-black/10">
          {shop.contact.phones.map((phone) => (
            <li key={phone} className="py-4 last:pb-1">
              <p className="text-xl font-bold tabular-nums">{phone}</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a href={telLink(phone)} aria-label={`ហៅ / Call ${phone}`} className={`${button} bg-primary text-white`}>
                  <PhoneIcon /> <span><Bilingual text={{ km: "ហៅ", en: "Call" }} /></span>
                </a>
                <a href={telegramLink(phone)} target="_blank" rel="noreferrer" aria-label={`Telegram ${phone}`} className={`${button} border border-primary text-primary`}>
                  <TelegramIcon /> Telegram
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  );
}
