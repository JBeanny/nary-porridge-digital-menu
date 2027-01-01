import { MenuView } from "@/components/menu-view";
import { menu } from "@/data/menu";

export default function Home() {
  return <MenuView menu={menu} />;
}
