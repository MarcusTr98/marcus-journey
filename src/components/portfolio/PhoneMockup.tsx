import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Monitor, Smartphone } from "lucide-react";
import type { Language } from "@/types";
import { translator } from "@/data/portfolio";

const mobileProducts = new Set(["response", "mastery", "store", "electronics", "quiz", "video"]);
export function PhoneMockup({
  id,
  compact = false,
  alt = "",
}: {
  id: string;
  compact?: boolean;
  alt?: string;
}) {
  if (!mobileProducts.has(id)) return null;
  return (
    <span className={compact ? "phoneFrame compact" : "phoneFrame"}>
      <Image
        src={`/products/mobile/${id}${compact ? "-small" : ""}.webp`}
        width={390}
        height={844}
        unoptimized
        alt={alt}
      />
    </span>
  );
}
export function DevicePreview({
  id,
  title,
  language,
  children,
}: {
  id: string;
  title: string;
  language: Language;
  children: ReactNode;
}) {
  const [mobile, show] = useState(false);
  const t = translator(language);
  if (!mobileProducts.has(id)) return children;
  const label = t("Điện thoại", "Mobile", "手机");
  return (
    <div className="devicePreview">
      <div
        className="devices"
        role="group"
        aria-label={t("Chọn thiết bị", "Choose device", "选择设备")}
      >
        <button aria-pressed={!mobile} onClick={() => show(false)}>
          <Monitor size={16} />
          {t("Máy tính", "Desktop", "电脑")}
        </button>
        <button aria-pressed={mobile} onClick={() => show(true)}>
          <Smartphone size={16} />
          {label}
        </button>
      </div>
      {mobile ? (
        <figure className="phoneStage">
          <PhoneMockup id={id} alt={title + " · " + label} />
          <figcaption>
            {id === "mastery"
              ? title
              : t("Giao diện với dữ liệu mẫu", "Interface with sample data", "使用示例数据的界面")}
          </figcaption>
        </figure>
      ) : (
        children
      )}
    </div>
  );
}
