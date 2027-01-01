"use client";

import { useEffect, useRef, useState } from "react";
import type { Category } from "@/data/menu";
import { fullName } from "@/data/shop";
import { About } from "./about";
import { Banner } from "./banner";
import { Bilingual } from "./bilingual";
import { ContactDialog } from "./contact-dialog";
import { CloseIcon, LogoMark, PhoneIcon, SearchIcon } from "./icons";
import { ItemCard } from "./item-card";
import { Provider } from "./provider";

const HEADER_HEIGHT = 108;

const t = {
  search: "ស្វែងរក / Search",
  close: "បិទការស្វែងរក / Close search",
  none: "រកមិនឃើញ / No results for",
  categories: "ប្រភេទម្ហូប / Menu categories",
};

export function MenuView({ menu }: { menu: Category[] }) {
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [active, setActive] = useState(menu[0].id);
  const [contactOpen, setContactOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const pills = useRef<HTMLUListElement>(null);

  const q = query.trim().toLowerCase();
  const visible = q
    ? menu
        .map((c) => ({
          ...c,
          items: c.items.filter((i) => `${i.id} ${i.name.en} ${i.name.km}`.toLowerCase().includes(q)),
        }))
        .filter((c) => c.items.length > 0)
    : menu;

  // Highlight the category currently under the header.
  useEffect(() => {
    const onScroll = () => {
      let current = menu[0].id;
      for (const c of menu) {
        const top = document.getElementById(c.id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= HEADER_HEIGHT + 40) current = c.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menu]);

  // Keep the highlighted pill in view.
  useEffect(() => {
    const list = pills.current;
    const pill = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (list && pill) {
      list.scrollTo({ left: pill.offsetLeft - (list.clientWidth - pill.offsetWidth) / 2, behavior: "smooth" });
    }
  }, [active]);

  // Android can hide the keyboard without blurring the field, so blur it when
  // the visible area grows back. Blurring closes an empty search.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!searching || !viewport) return;
    const height = () => viewport.height * viewport.scale;
    let smallest = height();
    const onResize = () => {
      smallest = Math.min(smallest, height());
      if (height() > smallest + 120) searchInput.current?.blur();
    };
    viewport.addEventListener("resize", onResize);
    return () => viewport.removeEventListener("resize", onResize);
  }, [searching]);

  const search = (value: string) => {
    setQuery(value);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const openSearch = () => {
    setSearching(true);
    // Focus within the tap itself, or iOS will not show the keyboard.
    searchInput.current?.focus({ preventScroll: true });
  };
  const closeSearch = () => {
    setSearching(false);
    searchInput.current?.blur();
    if (query) search("");
  };

  return (
    <div className="mx-auto min-h-svh max-w-5xl">
      <header className="sticky top-0 z-20 h-27 bg-primary px-3 pt-3 text-white shadow-md">
        <div className="flex items-center gap-3">
          <LogoMark />
          <h1 className="truncate text-base leading-10 font-bold sm:text-lg sm:leading-10">{fullName}</h1>
          <button
            type="button"
            aria-label="ទំនាក់ទំនង / Contact"
            onClick={() => setContactOpen(true)}
            className="ml-auto flex h-10 min-w-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/50 text-sm font-semibold sm:px-4"
          >
            <PhoneIcon />
            <span className="hidden sm:inline"><Bilingual text={{ km: "ទំនាក់ទំនង", en: "Contact" }} /></span>
          </button>
        </div>

        <div className="flex items-center py-3">
          {/* One element that grows from the round button into the field. */}
          <div
            className={`relative h-8 overflow-hidden rounded-full bg-primary-dark outline-offset-2 outline-accent transition-[width] duration-300 ease-out has-focus-visible:outline-2 motion-reduce:transition-none ${searching ? "w-full sm:w-64" : "w-8 shrink-0"}`}
          >
            <input
              ref={searchInput}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              value={query}
              tabIndex={searching ? 0 : -1}
              aria-hidden={!searching}
              aria-label={t.search}
              placeholder={t.search}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") closeSearch();
                if (e.key === "Enter") e.currentTarget.blur();
              }}
              // Keep the field while it has text, so the results stay.
              onBlur={() => { if (!q) closeSearch(); }}
              className={`absolute inset-0 size-full bg-transparent px-9 text-base text-white outline-none transition-opacity duration-200 placeholder:text-white/70 sm:text-sm ${searching ? "opacity-100" : "opacity-0"}`}
            />
            <button
              type="button"
              aria-label={t.search}
              aria-expanded={searching}
              tabIndex={searching ? -1 : 0}
              onMouseDown={(e) => e.preventDefault()}
              onClick={openSearch}
              className="absolute top-0 left-0 grid size-8 cursor-pointer place-items-center"
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              aria-label={t.close}
              onMouseDown={(e) => e.preventDefault()}
              onClick={closeSearch}
              className={`absolute top-0 right-0 grid size-8 cursor-pointer place-items-center transition-[opacity,visibility] duration-200 ${searching ? "" : "invisible opacity-0"}`}
            >
              <CloseIcon />
            </button>
          </div>
          <nav
            aria-label={t.categories}
            className={`min-w-0 flex-1 transition-[margin,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${searching ? "max-sm:invisible max-sm:opacity-0 sm:ml-2" : "ml-2"}`}
          >
            <ul ref={pills} className="no-scrollbar relative flex gap-2 overflow-x-auto">
              {visible.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    aria-current={active === c.id}
                    onClick={() => document.getElementById(c.id)?.scrollIntoView()}
                    className="h-8 cursor-pointer rounded-full bg-white px-3.5 font-medium whitespace-nowrap text-ink aria-[current=true]:bg-accent"
                  >
                    <Bilingual text={c.name} />
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        {!q && <Banner />}
        {visible.map((c, ci) => (
          <section key={c.id} id={c.id} className={`scroll-mt-27 pb-2 ${q ? "" : "last:min-h-[calc(100svh-108px)]"}`}>
            <div className="sticky top-27 z-10 flex justify-center bg-page py-1.5">
              <div className="flex w-4/5 items-center gap-2">
                <span className="h-0.5 grow rounded-full bg-black/15" />
                <h2 className="text-center text-lg font-semibold"><Bilingual text={c.name} /></h2>
                <span className="h-0.5 grow rounded-full bg-black/15" />
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-4 px-4 py-2">
              {c.items.map((item, i) => (
                <li key={item.id}>
                  {/* The first two rows can be on screen at load. */}
                  <ItemCard item={item} eager={ci === 0 && i < 4} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        {visible.length === 0 && (
          <p role="status" className="px-4 py-16 text-center text-muted">{t.none} “{query.trim()}”</p>
        )}
      </main>

      {!q && <About />}
      <Provider />

      {contactOpen && <ContactDialog onClose={() => setContactOpen(false)} />}
    </div>
  );
}
