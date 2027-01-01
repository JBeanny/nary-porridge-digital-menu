import { menu } from "./menu";
import { fullName, internationalPhone, shop } from "./shop";

/** schema.org description of the shop and its menu, for search engines. */
export const structuredData = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${shop.url}/#restaurant`,
  name: "Nary Porridge",
  alternateName: [shop.name, fullName],
  description: shop.about.text.en,
  url: shop.url,
  image: `${shop.url}${shop.photo}`,
  telephone: internationalPhone(shop.contact.phones[0]),
  servesCuisine: ["Cambodian", "Porridge"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Behind Sorya Mall",
    addressLocality: "Phnom Penh",
    addressCountry: "KH",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  hasMenu: {
    "@type": "Menu",
    url: shop.url,
    hasMenuSection: menu.map((category) => ({
      "@type": "MenuSection",
      name: `${category.name.km} / ${category.name.en}`,
      hasMenuItem: category.items.map((item) => ({
        "@type": "MenuItem",
        name: `${item.name.km} / ${item.name.en}`,
        image: `${shop.url}${item.image}`,
        ...(item.khr !== undefined && {
          offers: { "@type": "Offer", price: item.khr, priceCurrency: "KHR" },
        }),
      })),
    })),
  },
};
