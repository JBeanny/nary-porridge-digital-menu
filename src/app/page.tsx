import { MenuView } from "@/components/menu-view";
import { menu } from "@/data/menu";
import { structuredData } from "@/data/structured-data";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <MenuView menu={menu} />
    </>
  );
}
