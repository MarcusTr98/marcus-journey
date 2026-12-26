// Render once on the server. Each route has an explicit return lane outside the actions.
export function activity(training: boolean, lang: "vi" | "en", before: boolean) {
  const t = (vi: string, en: string) => (lang === "vi" ? vi : en);
  const steps = before
    ? training
      ? [
          t("Nhân sự mới", "New hire"),
          t("Đào tạo nội dung chung", "General training"),
          t("Học nhiều vị trí", "Train across multiple roles"),
          t("Đánh giá tổng hợp", "Broad assessment"),
          t("Bố trí vào vị trí công việc", "Assign a role"),
          t("Bổ sung thực hành|tại chuyền", "Additional practice|on the line"),
          t("Làm việc độc lập", "Independent work"),
        ]
      : [
          t("Bắt đầu ca sản xuất", "Start of shift"),
          t("Quan sát bằng mắt,|thiếu phiếu kiểm tra", "Visual inspection|without a check sheet"),
          t("Lỗi chưa thống kê,|vệ sinh bị bỏ sót", "Failures unclassified,|cleaning missed"),
          t("Dừng máy do sự cố,|sửa chữa kéo dài", "Breakdown, downtime|and lengthy repairs"),
          t("Tình trạng máy|chưa được ghi nhận", "Machine condition|not recorded"),
          t("Bàn giao thiếu thông tin|cho ca sau", "Incomplete handover|to the next shift"),
        ]
    : training
      ? [
          t("Nhân sự mới", "New hire"),
          t("Định hướng vị trí", "Role orientation"),
          t("Đào tạo theo nhóm|công việc", "Train by work group"),
          t(
            "Thực hành thao tác chuẩn|và các thao tác khó",
            "Practice standard work|and complex tasks",
          ),
          t("Đạt đánh giá?", "Passed?"),
          t("Thực hành tại chuyền|và xác nhận năng lực", "Practice on the line|and verify skills"),
          t("Làm việc độc lập", "Independent work"),
          t("Đánh giá định kỳ · PDCA", "Periodic review · PDCA"),
        ]
      : [
          t("Bắt đầu ca sản xuất", "Start of shift"),
          t("Thống kê lỗi bằng QC Tools", "Classify failures with QC tools"),
          t("Cập nhật hướng dẫn|và tiêu chuẩn thao tác", "Update guidance|and work standards"),
          t("Vệ sinh và kiểm tra|theo phiếu kiểm tra", "Clean and inspect|using a check sheet"),
          t("Có bất thường?", "Issue found?"),
          t("Xử lý sớm và ghi nhận", "Respond early and record"),
          t("Vận hành theo tiêu chuẩn", "Follow standard work"),
          t(
            "Bàn giao tình trạng máy|cho ca tiếp theo",
            "Hand over machine status|to the next shift",
          ),
        ];
  const action = (i: number, y: number) => {
    const lines = steps[i].split("|");
    const start = i === 0 || (before && training && i === steps.length - 1);
    const risk = before && (training ? i === 3 || i === 5 : i === 3);
    const [fill, edge] = start
      ? ["okbg", "ok-edge"]
      : risk
        ? ["badbg", "bad"]
        : before
          ? ["panel", "bd"]
          : ["blue-bg", "blue-edge"];
    return `<rect x="20" y="${y - 24}" width="232" height="48" rx="${start ? 24 : 10}" fill="var(--${fill})" stroke="var(--${edge})"/>
 ${lines.map((line, j) => `<text x="136" y="${y + 5 + 18 * j - 9 * (lines.length - 1)}">${line}</text>`).join("")}`;
  };
  const route = before ? "before" : "route";
  const arrow = (d: string) =>
    `<path d="${d}" stroke="var(--ac)" stroke-width="1.7" fill="none" marker-end="url(#${route}-tip)"/>`;
  const label = (x: number, y: number, s: string) =>
    `<text class="guard" x="${x}" y="${y}">${s}</text>`;
  const desc = before
    ? ""
    : training
      ? t(
          "Chưa đạt thì quay lại đào tạo theo nhóm. Đạt thì thực hành tại chuyền.",
          "Repeat group training until the assessment is passed, then practice on the line.",
        )
      : t(
          "Nếu có bất thường, xử lý và ghi nhận trước khi vận hành. Bàn giao cuối ca để bắt đầu ca mới.",
          "Resolve and record any issue before operating. Hand over at the end of each shift.",
        );
  const header = `<svg class="process activity" viewBox="0 0 320 660" role="img" text-anchor="middle" aria-labelledby="${route}-title ${route}-desc">
 <title id="${route}-title">${before ? t("Trước cải tiến · ", "Before · ") : ""}${training ? (before ? t("Đào tạo chung", "General training") : t("Đào tạo theo vị trí", "Role-based training")) : t("Kiểm tra và bàn giao ca", "Inspection and shift handover")}</title>
 <desc id="${route}-desc">${steps.join(". ").replaceAll("|", " ")}. ${desc}</desc>
 <defs><marker id="${route}-tip" orient="auto" markerWidth="6" markerHeight="6" refX="6" refY="3"><path d="M0 0L6 3L0 6Z" fill="var(--ac)"/></marker></defs>`;
  if (before) {
    const spacing = 592 / (steps.length - 1);
    const nodes = steps.map((_, i) => {
      const y = 32 + i * spacing;
      return action(i, y) + (i === steps.length - 1 ? "" : arrow(`M136 ${y + 24}v${spacing - 48}`));
    });
    return `${header}<g transform="translate(24 0)">${nodes.join("")}</g></svg>`;
  }
  return `${header}
 ${[32, 104, 176, 248].map((y, i) => action(i, y) + arrow(`M136 ${y + 24}v24`)).join("")}
 <path d="M136 296L240 338L136 380L32 338Z" fill="var(--warm-bg)" stroke="var(--orange)"/>
 <text x="136" y="343">${steps[4]}</text>
 ${arrow("M136 380V416")}${label(166, 402, training ? t("Đạt", "Pass") : t("Có", "Yes"))}
 ${
   training
     ? arrow("M240 338H280Q288 338 288 330V184Q288 176 280 176H252") +
       label(278, 290, t("Chưa đạt", "Not yet"))
     : arrow("M240 338H272Q280 338 280 346V488Q280 496 272 496H144") +
       label(280, 398, t("Không", "No")) +
       arrow("M252 624H302Q310 624 310 616V40Q310 32 302 32H252")
 }
 ${action(5, 440)}
 ${training ? arrow("M136 464V528") : arrow("M136 464V488") + '<path d="M136 488l8 8-8 8-8-8Z" fill="var(--ac)"/>' + arrow("M136 504V528")}
 ${action(6, 552)}${arrow("M136 576V600")}${action(7, 624)}
 </svg>`;
}
