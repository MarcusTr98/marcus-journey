"use client";
import type { Language } from "@/types";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { languages } from "@/data/locales";
export default function LanguageOptions({ language, slug }: { language: Language; slug?: string }) {
  return (
    <Select
      defaultOpen
      value={language}
      onValueChange={(l) =>
        location.assign("/" + l + (slug ? "/work/" + slug : "") + location.hash)
      }
    >
      <SelectTrigger aria-label="Language">
        <SelectValue>{language.toUpperCase()}</SelectValue>
      </SelectTrigger>
      <SelectContent position="popper">
        {languages.map((l) => (
          <SelectItem key={l} value={l}>
            {l.toUpperCase()}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
