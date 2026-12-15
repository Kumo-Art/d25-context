import MenuItemCard from "@/components/MenuItemCard";
import { menu } from "@/data/menu";
import Image from "next/image";

export default function Home() {
  return (
   <main className="mx-auto max-w-2xl p-8">
         <h1 className="mb-6 text-3xl font-bold">Fresh Today</h1>
         <ul className="space-y-2">
              {
                menu.map((item) => (
                  <li key={item.name}>
                      <MenuItemCard item={item} />
                  </li>
                ))
              }
         </ul>
   </main>
  );
}
