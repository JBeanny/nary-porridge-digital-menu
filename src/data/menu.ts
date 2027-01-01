export type Text = { km: string; en: string };

export type MenuItem = {
  id: string;
  name: Text;
  /** Price in riel, e.g. 8000. The dollar price is calculated. Hidden if missing. */
  khr?: number;
  badge?: Text;
  /** Square photo in /public. */
  image: string;
};

export type Category = { id: string; name: Text; items: MenuItem[] };

// Dishes and numbers from the shop's printed menu, which shows no prices.
// To add one: { id: "01", khr: 8000, name: ... }
export const menu: Category[] = [
  {
    id: "braised",
    name: { en: "Braised dishes", km: "ម្ហូបខ" },
    items: [
      { id: "01", name: { km: "ត្រីខ", en: "Braised fish" }, image: "/menu/01.jpg" },
      { id: "02", name: { km: "ខពោះវៀនជ្រូក", en: "Braised pork intestines" }, image: "/menu/02.jpg" },
      { id: "03", name: { km: "ខពោះតាន់", en: "Braised pork chitterlings" }, image: "/menu/03.jpg" },
      { id: "04", name: { km: "ខជើងជ្រូក", en: "Braised pork leg" }, image: "/menu/04.jpg" },
      { id: "05", name: { km: "ខកង្កែប", en: "Braised frog" }, image: "/menu/05.jpg" },
      { id: "06", name: { km: "ខខួរជ្រូក", en: "Braised pork brain" }, image: "/menu/06.jpg" },
      { id: "07", name: { km: "ខពងទា", en: "Braised duck eggs" }, image: "/menu/07.jpg" },
      { id: "08", name: { km: "ខតៅហ៊ូ", en: "Braised tofu" }, image: "/menu/08.jpg" },
    ],
  },
  {
    id: "sides",
    name: { en: "Side dishes", km: "ម្ហូបអម" },
    items: [
      { id: "09", name: { km: "ត្រីងៀត", en: "Dried fish" }, image: "/menu/09.jpg" },
      { id: "10", name: { km: "ត្រីហើម", en: "Salted fish" }, image: "/menu/10.jpg" },
      { id: "11", name: { km: "ពងទាប្រៃ", en: "Salted duck eggs" }, image: "/menu/11.jpg" },
      { id: "12", name: { km: "ត្រីចហុយ", en: "Steamed fish" }, image: "/menu/12.jpg" },
      { id: "13", name: { km: "ពងទាចៀនឆៃប៉ូវ", en: "Fried duck egg with preserved radish" }, image: "/menu/13.jpg" },
      { id: "14", name: { km: "សាច់ក្រក", en: "Sausage" }, image: "/menu/14.jpg" },
      { id: "15", name: { km: "សាច់ជ្រូកផាត់", en: "Pork floss" }, image: "/menu/15.jpg" },
      { id: "24", name: { km: "សណ្តែកដីលីង", en: "Roasted peanuts" }, image: "/menu/24.jpg" },
    ],
  },
  {
    id: "tossed",
    name: { en: "Spicy tossed dishes", km: "ម្ហូបក្រឡុក" },
    items: [
      { id: "16", name: { km: "បង្គាក្រៀមក្រឡុក", en: "Tossed dried shrimp" }, image: "/menu/16.jpg" },
      { id: "17", name: { km: "ត្រីហើមក្រឡុក", en: "Tossed salted fish" }, image: "/menu/17.jpg" },
      { id: "18", name: { km: "ពងទាប្រៃក្រឡុក", en: "Tossed salted duck egg" }, image: "/menu/18.jpg" },
      { id: "19", name: { km: "ជ្រក់ក្រឡុកគ្រប់មុខ", en: "Tossed mixed pickles" }, image: "/menu/19.jpg" },
      { id: "20", name: { km: "ត្រសក់ចាវក្រឡុក", en: "Tossed pickled cucumber" }, image: "/menu/20.jpg" },
      { id: "21", name: { km: "ជ្រក់ស្ពៃក្រឡុក", en: "Tossed pickled mustard greens" }, image: "/menu/21.jpg" },
      { id: "22", name: { km: "ឆៃប៉ូវក្រឡុក", en: "Tossed preserved radish" }, image: "/menu/22.jpg" },
      { id: "23", name: { km: "ឆៃថាវក្រឡុក", en: "Tossed white radish" }, image: "/menu/23.jpg" },
    ],
  },
];
