"use client";
import { Menu } from "lucide-react";
import { Sheet, SheetTrigger, SheetContent, SheetClose, SheetTitle } from "@/components/ui/sheet";
export default function MobileMenu({ home, nav }: { home: string; nav: string[][] }) {
  return (
    <Sheet defaultOpen>
      <SheetTrigger asChild>
        <button className="burger" aria-label="Menu">
          <Menu />
        </button>
      </SheetTrigger>
      <SheetContent aria-describedby={undefined}>
        <SheetTitle>Marcus Journey</SheetTitle>
        {nav.map(([id, name]) => (
          <SheetClose key={id} asChild>
            <a href={home + "#" + id}>{name}</a>
          </SheetClose>
        ))}
      </SheetContent>
    </Sheet>
  );
}
