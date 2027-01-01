import type { Text } from "./menu";

/** Shop details. */
export const shop = {
  url: "https://nary-porridge.buon18.com",
  name: "បបរស ណារី",
  location: "ក្រោយផ្សារសូរិយា",
  /** Text for search engines and the section at the end of the menu. */
  about: {
    title: { km: "បបរនៅភ្នំពេញ ក្បែរផ្សារសូរិយា", en: "Porridge in Phnom Penh, near Sorya Mall" } satisfies Text,
    text: {
      km: "បបរស ណារី ជាហាងលក់បបរ នៅក្រោយផ្សារសូរិយា រាជធានីភ្នំពេញ បើកលក់ 24ម៉ោង។ មានបបរស ញ៉ាំជាមួយម្ហូបខ ត្រីងៀត ពងទាប្រៃ និងជ្រក់ក្រឡុក។",
      en: "Nary Porridge is a Cambodian porridge shop behind Sorya Mall in Phnom Penh, open 24 hours. Have white rice porridge with food like braised pork, dried fish, salted duck eggs and spicy tossed pickles.",
    } satisfies Text,
  },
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

/** 098... becomes +85598... */
export const internationalPhone = (phone: string) => `+855${digits(phone).replace(/^0/, "")}`;

export const telLink = (phone: string) => `tel:${digits(phone)}`;

/** Telegram needs the country code. */
export const telegramLink = (phone: string) => `https://t.me/${internationalPhone(phone)}`;
