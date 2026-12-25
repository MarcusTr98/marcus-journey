"use client";

import { useState, useRef, useEffect } from "react";
import { cvByLanguage, type CvLanguage } from "@/data/profile";
import type { Language } from "@/types";
import { Dialog, DialogContent, DialogPrimitive, DialogClose } from "@/components/ui/dialog";
import ArrowIcon from "@/components/ArrowIcon";

const cvOptions = {
  vi: { flag: "🇻🇳", name: "Tiếng Việt", code: "VI" },
  en: { flag: "🇬🇧", name: "English", code: "EN" },
  zh: { flag: "🇨🇳", name: "中文", code: "ZH" },
} as const;

const labels = {
  vi: {
    title: "Hồ sơ năng lực",
    hint: "Chọn ngôn ngữ để xem nhanh hoặc tải CV.",
    preview: "Xem nhanh",
    download: "Tải CV",
    close: "Đóng",
  },
  en: {
    title: "Curriculum vitae",
    hint: "Choose a language to preview or download.",
    preview: "Quick preview",
    download: "Download CV",
    close: "Close",
  },
  zh: {
    title: "个人简历",
    hint: "选择语言以快速预览或下载简历。",
    preview: "快速预览",
    download: "下载简历",
    close: "关闭",
  },
} as const;

export default function CvCenter({
  language,
  onClose,
}: {
  language: Language;
  onClose: () => void;
}) {
  const [selected, setSelected] = useState<CvLanguage>(language);
  const t = labels[language];
  const [closing, setClosing] = useState(false);
  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(onClose, 180);
    return () => clearTimeout(timer);
  }, [closing, onClose]);
  const previous = useRef<HTMLElement | null>(
    typeof document === "undefined" ? null : (document.activeElement as HTMLElement),
  );

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) {
          if (matchMedia("(prefers-reduced-motion: reduce)").matches) onClose();
          else setClosing(true);
        }
      }}
    >
      <DialogContent
        data-closing={closing}
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          previous.current?.focus();
        }}
        showCloseButton={false}
      >
        <header>
          <div>
            <span className="kicker">MARCUS TRAN · CV</span>
            <DialogPrimitive.Title>{t.title}</DialogPrimitive.Title>
            <DialogPrimitive.Description>{t.hint}</DialogPrimitive.Description>
          </div>
          <DialogClose aria-label={t.close}>{t.close} ×</DialogClose>
        </header>
        <div className="cv-language-list" role="tablist" aria-label="CV language">
          {(Object.keys(cvOptions) as CvLanguage[]).map((key) => {
            const option = cvOptions[key];
            return (
              <button
                key={key}
                className={selected === key ? "is-active" : ""}
                onClick={() => setSelected(key)}
                role="tab"
                tabIndex={selected === key ? 0 : -1}
                onKeyDown={(e) => {
                  if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
                  e.preventDefault();
                  const keys = Object.keys(cvOptions) as CvLanguage[];
                  const index =
                    (keys.indexOf(key) + (e.key === "ArrowRight" ? 1 : -1) + keys.length) %
                    keys.length;
                  setSelected(keys[index]);
                  (e.currentTarget.parentElement?.children[index] as HTMLElement)?.focus();
                }}
                aria-selected={selected === key}
              >
                <span aria-hidden="true">{option.flag}</span>
                <strong>{option.name}</strong>
                <small>
                  {t.preview} <ArrowIcon direction="right" />
                </small>
              </button>
            );
          })}
        </div>
        <div className="cv-preview">
          <iframe
            key={selected}
            src={`${cvByLanguage[selected]}#view=FitH&toolbar=0`}
            title={`${cvOptions[selected].name} CV preview`}
          />
          <a
            href={cvByLanguage[selected]}
            download={`Marcus-Tran-CV-${cvOptions[selected].code}.pdf`}
          >
            {cvOptions[selected].flag} {t.download} · {cvOptions[selected].name}{" "}
            <ArrowIcon direction="down" />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
