import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Monitor, Smartphone, ChevronLeft, ChevronRight } from "lucide-react";
import type { Language } from "@/types";
import { translator } from "@/data/portfolio";

const mobileProducts = new Set(["response", "mastery", "store", "electronics", "quiz", "video"]);
export function PhoneMockup({
  id,
  compact = false,
  index = 0,
  alt = "",
}: {
  id: string;
  compact?: boolean;
  index?: number;
  alt?: string;
}) {
  if (!mobileProducts.has(id)) return null;
  return (
    <span className={compact ? "phoneFrame compact" : "phoneFrame"} data-phone={id}>
      <Image
        src={`/products/mobile/${id}${index ? "-" + index : ""}${compact ? "-small" : ""}.webp`}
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
  const [index, setIndex] = useState(0);
  const [start, setStart] = useState(0);
  if (!mobileProducts.has(id)) return children;
  const label = t("Điện thoại", "Mobile", "手机");
  const captions: Record<string, string[]> = {
    store: [
      "Marcus AI",
      t("Chốt đơn", "Checkout", "结算"),
      t("Bản đồ cửa hàng", "Store map", "门店地图"),
      t("Tìm kiếm", "Search", "搜索"),
    ],
    response: [
      t("Cổng thông tin", "Citizen portal", "居民门户"),
      t("Báo tình trạng", "Report status", "上报状态"),
      t("Điểm sơ tán", "Evacuation sites", "疏散点"),
    ],
    mastery: [
      t("Trang chủ", "Home", "首页"),
      t("Lộ trình", "Learning path", "学习路径"),
      t("Thực hành", "Practice", "实践"),
    ],
    electronics: [
      t("Danh mục", "Catalog", "目录"),
      t("Cấu hình", "Options", "配置"),
      t("Giỏ hàng", "Cart", "购物车"),
    ],
    quiz: [
      t("Làm bài", "Quiz", "答题"),
      t("Kết quả", "Result", "成绩"),
      t("Ôn tập", "Review", "复习"),
    ],
  };
  const labels = captions[id] ?? [
    t("Trang chủ", "Home", "首页"),
    t("Đăng nhập", "Login", "登录"),
    t("Đăng ký", "Register", "注册"),
  ];
  const move = (step: number) => setIndex((i) => (i + step + labels.length) % labels.length);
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
        <figure
          className="phoneStage"
          data-product={id}
          onKeyDown={(e) => {
            if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
              e.preventDefault();
              move(e.key === "ArrowRight" ? 1 : -1);
            }
          }}
          onTouchStart={(e) => setStart(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - start;
            if (Math.abs(dx) > 60) move(dx < 0 ? 1 : -1);
          }}
        >
          <div className="phonePair" aria-live="polite">
            {labels.slice(0, 2).map((_, offset) => {
              const i = (index + offset) % labels.length;
              return (
                <div key={i}>
                  <PhoneMockup id={id} index={i} alt={title + " · " + label + " · " + labels[i]} />
                  <span>
                    {i + 1}/{labels.length} · {labels[i]}
                  </span>
                </div>
              );
            })}
          </div>
          {labels.length > 2 && (
            <div className="phoneControls">
              <button
                aria-label={t("Ảnh trước", "Previous image", "上一张")}
                onClick={() => move(-1)}
              >
                <ChevronLeft />
              </button>
              <button aria-label={t("Ảnh sau", "Next image", "下一张")} onClick={() => move(1)}>
                <ChevronRight />
              </button>
            </div>
          )}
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
