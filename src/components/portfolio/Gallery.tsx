import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { translator } from "@/data/portfolio";
import type { Language } from "@/types";
import { Zoom, responseShots } from "./Showcase";

const repos: Record<string, string> = {
  store: "DATN-MarcusStore",
  video: "Marcus-video",
  quiz: "Quiz-clb-sql",
  electronics: "Marcus-electronics",
};
export function repository(id: string) {
  return repos[id] && "https://github.com/MarcusTr98/" + repos[id];
}

export function Gallery({
  id,
  title,
  language,
}: {
  id: string;
  title: string;
  language: Language;
}) {
  const t = translator(language),
    home = t("Trang chủ", "Home", "首页"),
    detail = t("Chi tiết sản phẩm", "Product details", "商品详情");
  const labels: Record<string, string[]> = {
    response: responseShots(language),
    store: [
      home,
      t("Tư vấn sản phẩm với Marcus AI", "Marcus AI shopping assistant", "Marcus AI 智能导购"),
      t("Tổng quan quản trị", "Admin dashboard", "管理面板"),
      t("AI Business Analytics", "AI Business Analytics", "AI 经营分析"),
      t("Tìm kiếm và bộ lọc", "Search and filters", "搜索与筛选"),
      detail,
      t("Tạo tài khoản", "Registration", "注册"),
    ],
    electronics: [
      t("Danh mục sản phẩm", "Product catalog", "商品列表"),
      detail,
      t("Giỏ hàng", "Shopping cart", "购物车"),
      home,
    ],
    video: [
      home,
      t("Tìm video", "Video search", "视频搜索"),
      t("Thống kê quản trị", "Admin dashboard", "管理面板"),
      t("Quản lý video", "Video management", "视频管理"),
    ],
    quiz: [
      t("Làm bài", "Quiz", "答题"),
      t("Tham gia", "Join", "参与"),
      t("Kết quả", "Results", "成绩"),
      t("Ôn tập", "Review", "复习"),
    ],
  };
  const shots = labels[id],
    [index, set] = useState(0),
    touch = useRef([0, 0]);
  const move = (delta: number) => set((i) => (i + delta + shots.length) % shots.length);
  const path = "/products/" + id + "/",
    src = path + index + ".webp",
    alt = title + " · " + shots[index];
  return (
    <section
      className="gallery"
      aria-label={title}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          e.stopPropagation();
          move(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <figure
        className="detailImage"
        onTouchStart={(e) => {
          const a = e.touches[0];
          touch.current = [a.clientX, a.clientY];
        }}
        onTouchEnd={(e) => {
          const a = e.changedTouches[0],
            dx = a.clientX - touch.current[0],
            dy = a.clientY - touch.current[1];
          if (!e.touches.length && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4)
            move(dx > 0 ? -1 : 1);
        }}
      >
        <Image src={src} alt={alt} width={1440} height={900} unoptimized priority />
        <Zoom src={src} title={alt} language={language} />
      </figure>
      <div className="galleryNav">
        <button aria-label={t("Ảnh trước", "Previous image", "上一张")} onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        {shots.map((label, i) => (
          <button key={label} aria-label={label} aria-pressed={i === index} onClick={() => set(i)}>
            <Image src={path + i + "-small.webp"} width={240} height={150} alt="" unoptimized />
          </button>
        ))}
        <button aria-label={t("Ảnh sau", "Next image", "下一张")} onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
      <div className="galleryCaption">
        <span aria-live="polite">
          {index + 1}/{shots.length} · {shots[index]}
        </span>
        {id !== "video" && (
          <span>
            {t("Ảnh chụp với dữ liệu mẫu", "Screenshots with sample data", "截图使用示例数据")}
          </span>
        )}
      </div>
    </section>
  );
}
