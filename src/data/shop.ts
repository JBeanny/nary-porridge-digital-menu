import type { Text } from "./menu";

/** Shop details. */
export const shop = {
  name: "បបរស ណារី",
  location: "ក្រោយផ្សារសូរិយា",
  hours: { km: "បើកលក់ 24ម៉ោង", en: "Open 24 hours" } satisfies Text,
  /** Square photo shown in the banner. */
  photo: "/storefront.jpg",
  /** Riel per US dollar, used to work out the dollar price. */
  khrPerUsd: 4000,
  contact: {
    /** Each number can be called or opened in Telegram. */
    phones: ["098 321 007", "086 667 016"],
  },
};

export const fullName = `${shop.name} ${shop.location}`;

const digits = (phone: string) => phone.replace(/\D/g, "");

export const telLink = (phone: string) => `tel:${digits(phone)}`;

/** Telegram needs the country code: 098... becomes +85598... */
export const telegramLink = (phone: string) => `https://t.me/+855${digits(phone).replace(/^0/, "")}`;
