import { shop } from "@/data/shop";

export function About() {
  const { title, text } = shop.about;
  return (
    <section className="mx-auto max-w-xl px-4 pt-8 text-center">
      <h2 className="text-lg font-bold">
        {title.km}
        <span lang="en" className="block">{title.en}</span>
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">{text.km}</p>
      <p lang="en" className="mt-2 text-sm leading-relaxed text-muted">{text.en}</p>
    </section>
  );
}
