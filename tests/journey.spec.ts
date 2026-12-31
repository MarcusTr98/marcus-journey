import { test, expect } from "@playwright/test";
import { portfolio } from "../src/data/portfolio";
const products = portfolio("vi").projects;
const commercial = products.filter((p) => p.category === "commercial").length;
const featuredProjects = products.filter((p) => p.featured);
const academicProjects = products.filter((p) => !p.featured);
const javaCount = products.filter((p) => p.stack.some((name) => /^Java( \d+)?$/.test(name))).length;
test("Vietnamese landing, commercial links and timeline", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/vi$/);
  await expect(page.locator("h1")).toHaveText("Marcus Tran.");
  await expect(page.locator("#projects .project")).toHaveCount(products.length);
  await page.getByRole("button", { name: "Cá nhân" }).click();
  await expect(page.locator("#projects .project")).toHaveCount(commercial);
  await expect(page.locator("#case-studies a")).toHaveCount(4);
  await expect(page.locator(".pathway")).toContainText("Toyota Boshoku");
  await expect(page.locator(".pathway")).toContainText("Zero Defect");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBeTruthy();
  await page.locator(".tasks .productLink").click();
  await expect(page.locator("article")).toContainText("Wails");
  await expect(page.locator("article a.cta")).toHaveAttribute("href", /giao-viec-nhanh\//);
});
test("themes persist across localized detail pages", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("button", { name: "Monochrome", exact: true })).toHaveCount(0);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Dark" }).click();
  await page.goto("/zh/work/training");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.frameLocator(".kaizenReport").locator("html")).toHaveAttribute(
    "data-theme",
    "dark",
  );
  await expect(page.locator("article")).toContainText("模拟");
  await page.goto("/cases/usb-guardian.en.html");
  await expect(page.locator("article")).toContainText(".NET 10");
});
test("CV preview and download", async ({ page }) => {
  await page.goto("/vi");
  await page.getByRole("button", { name: "Tối", exact: true }).click();
  await page.getByRole("button", { name: "Tải CV", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("tab")).toHaveCount(2);
  await expect(dialog).toHaveCSS("filter", "none");
  expect(
    await dialog
      .getByRole("tab")
      .evaluateAll((tabs) => new Set(tabs.map((el) => el.getBoundingClientRect().top)).size),
  ).toBe(1);
  await dialog.getByRole("tab", { name: /English/ }).click();
  await expect(dialog.locator("iframe")).toHaveAttribute("src", /marcus-tran-cv-en.pdf/);
  await expect(dialog.locator("a[download]")).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});
test("3D route opens separately", async ({ page }) => {
  await page.goto("/vi");
  await page.locator("a.ride").click();
  await expect(page).toHaveURL(/vi\/journey/);
  await expect(page.locator(".topbar")).toHaveCount(0);
  await expect(page.locator(".journey-shell")).toBeVisible();
});

test("career chapters, portrait and archived reports", async ({ page }) => {
  await page.goto("/vi");
  await page.getByRole("button", { name: "Tối", exact: true }).click();
  await expect(page.locator(".chapters button")).toHaveCount(3);
  await page.locator(".chapters button").nth(1).click();
  await page.getByRole("button", { name: "Trang 2" }).click();
  await expect(page.locator(".pathway")).toContainText("Chuyên viên tổ chức sự kiện");
  await expect(page.locator(".pathway")).not.toContainText("VHunter Event");
  await page.locator(".chapters button").nth(2).click();
  await expect(page.locator(".pathway")).toContainText("Freelance");
  await expect(page.locator(".pathway article")).toHaveCount(1);
  await page.getByRole("button", { name: "Trang 2" }).click();
  await expect(page.locator(".pathway")).toContainText("Giảng dạy công nghệ");
  await page.getByRole("button", { name: "Trang 3" }).click();
  await expect(page.locator(".pathway")).toContainText("Giáo dục cộng đồng");
  expect(
    await page.locator(".business img").evaluate((img) => {
      for (let e: Element | null = img; e; e = e.parentElement)
        if (getComputedStyle(e).filter !== "none") return false;
      return true;
    }),
  ).toBeTruthy();
  await page.goto("/vi/work/waste");
  const frame = page.frameLocator(".kaizenReport");
  await expect(frame.locator("#board")).toBeVisible();
  await frame.locator("#step").click();
  await page.goto("/vi/work/mastery");
  await expect(page.locator(".detail")).toContainText("Giáo án thực hành");
  await expect(page.locator(".projectLab,.architecture")).toHaveCount(0);
  await expect(page.locator("iframe")).toHaveAttribute(
    "src",
    "https://marcustr98.github.io/github-mastery/",
  );
});

test("language, navigation and accessible skill filters", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await page.getByRole("combobox", { name: "Language" }).click();
  await page.getByRole("option", { name: "VI" }).click();
  await expect(page).toHaveURL(/\/vi$/);
  if (isMobile) {
    await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("dialog").getByText("Dự án phần mềm").click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
  const java = page.getByRole("button", { name: "Java · " + javaCount + " dự án", exact: true });
  await java.click();
  await expect(page.locator("#projects .project")).toHaveCount(javaCount);
  await page.getByRole("button", { name: "Tất cả" }).click();
  await expect(page.locator("#projects .project")).toHaveCount(products.length);
  await expect(page.locator(".skillGrid")).toContainText("React");
  await page.getByRole("button", { name: "Kỹ năng tiếp theo" }).click();
  await expect(page.locator(".skillGrid")).toContainText("Postman");
  await page.getByRole("button", { name: "Kỹ năng trước" }).click();
  await expect(page.locator(".skillGrid")).toContainText("Wails");
});
test("swipe, dark CV contrast, and copy confirmation", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-write"]);
  await page.goto("/vi");
  await page.getByRole("button", { name: "Tối", exact: true }).click();
  await page.getByRole("button", { name: "Tải CV", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCSS("background-color", "rgb(18, 18, 21)");
  await page.keyboard.press("Escape");
  await page.locator(".chapters button").nth(2).click();
  const path = page.locator(".pathway");
  await path.dispatchEvent("touchstart", {
    touches: [{ identifier: 1, clientX: 240, clientY: 300 }],
  });
  await path.dispatchEvent("touchend", {
    changedTouches: [{ identifier: 1, clientX: 80, clientY: 310 }],
  });
  await expect(path).toContainText("Giảng dạy công nghệ");
  await page.getByRole("button", { name: "Sao chép email" }).click();
  await expect(page.getByText("Đã sao chép")).toBeVisible();
});

test("production reports switch theme without resetting diagrams or progress", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const id of ["training", "waste", "tpm"]) {
    await page.goto("/vi/work/" + id);
    const frame = page.frameLocator(".kaizenReport");
    const surface = frame.locator(".box").first();
    await expect(surface).toHaveCSS("background-color", "rgb(255, 255, 255)");
    if (id === "waste") {
      await frame.locator("#step").click();
      await expect(frame.locator("#board .done")).toHaveCount(1);
    } else {
      const diagrams = frame.locator("svg.activity");
      await expect(diagrams).toHaveCount(2);
      await expect(diagrams.first()).toBeVisible();
      await expect(diagrams.last()).toBeVisible();
      await expect(diagrams.first().locator("path[marker-end]")).toHaveCount(
        id === "training" ? 6 : 5,
      );
      await expect(frame.locator("svg.activity .guard")).toHaveCount(2);
    }
    await page.getByRole("button", { name: "Tối", exact: true }).click();
    await expect(frame.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(frame.locator("main h2").first()).toBeVisible();
    await expect(surface).toHaveCSS("background-color", "rgb(29, 29, 35)");
    await expect(frame.locator(".c,.card").first()).toHaveCSS(
      "background-color",
      "rgb(29, 29, 35)",
    );
    await expect(frame.locator(".c h3,.card h3").first()).toHaveCSS("color", "rgb(177, 206, 255)");
    await expect(frame.locator(".k,.kpi").first()).toHaveCSS("background-color", "rgb(29, 29, 35)");
    expect(
      await frame
        .locator("main *")
        .evaluateAll((nodes) =>
          nodes
            .filter((el) => getComputedStyle(el).backgroundColor === "rgb(255, 255, 255)")
            .map((el) => el.tagName),
        ),
    ).toEqual([]);
    await page.getByRole("button", { name: "Sáng", exact: true }).click();
    await expect(surface).toHaveCSS("background-color", "rgb(255, 255, 255)");
    if (id === "waste") await expect(frame.locator("#board .done")).toHaveCount(1);
  }
});
test("project previews, keyboard and search", async ({ page }) => {
  await page.goto("/vi");
  await expect(page.locator(".projectCover")).toHaveCount(academicProjects.length);
  await expect(page.locator("#projects a.project")).toHaveCount(products.length);
  await expect(page.locator("#projects .project :is(button,a)")).toHaveCount(0);
  await page.locator(".tasks .productLink").click();
  await expect(page).toHaveURL(/work\/tasks$/);
  const panel = page.locator("dialog");
  await expect(page.locator(".quick,.reader,dialog")).toHaveCount(0);
  await expect(page.locator(".detailImage img")).toBeVisible();
  await expect(page.locator(".compare")).toHaveCount(0);
  await expect(page.locator(".architecture")).toContainText("SQLite");
  await page.goto("/vi");
  await expect(page.locator(".projectCover")).toHaveCount(academicProjects.length);
  // Wait for client effects to mount before sending the keyboard shortcut.
  await page.locator(".railPause").first().waitFor({ state: "attached" });
  await page.keyboard.press("Control+k");
  await panel.getByRole("textbox").fill("giang day cong nghe");
  await page.keyboard.press("Enter");
  await expect(page.locator(".pathway")).toContainText("Giảng dạy công nghệ");
  await expect(page.locator(".chapters a")).toHaveAttribute("href", /stop=teaching/);
});

test("seven project architectures", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/en");
  await expect(page.locator("#projects .quiz .displayShell img").first()).toHaveAttribute(
    "src",
    "/products/quiz/2-small.webp",
  );
  await page.locator("#projects a[href$='/work/quiz'] .projectCover").first().click();
  await expect(page).toHaveURL(/work\/quiz$/);
  await expect(page.locator(".demo-quiz")).toHaveCount(0);
  await page.goto("/en/work/tasks");
  await expect(page.locator(".compare")).toHaveCount(0);
  await page.setViewportSize({ width: 1024, height: 768 });
  for (const id of [
    "tasks",
    "sentry",
    "response",
    "money",
    "store",
    "quiz",
    "video",
    "electronics",
  ]) {
    await page.goto("/en/work/" + id);
    await expect(page.locator(".architecture")).toHaveCount(1);
    expect(await page.locator(".architecture dt").count()).toBeGreaterThanOrEqual(4);
    await expect(page.locator(".architecture dd span")).toHaveCount(
      await page.locator(".detail .tags span").count(),
    );
    await expect(page.locator(".detail")).toHaveCSS("max-width", "1040px");
    if (id === "store") {
      await expect(page.locator(".detail")).toContainText("Graduation project");
      await expect(page.locator(".detail")).toContainText("SQL Server");
    }
  }
});
test("3D direct link skips earlier milestones", async ({ page }) => {
  test.setTimeout(65000);
  await page.goto("/vi/journey?stop=teaching", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".journey-album-trigger,.milestone-dots")).toHaveCount(0);
  await expect(page.locator(".milestone-panel h2")).toContainText("Đào tạo công nghệ", {
    timeout: 45000,
  });
  await expect(page.locator(".journey-screen-copy,.graduation-message")).toHaveCount(0);
  const toggle = page.locator(".milestone-panel-more");
  await expect(page.locator(".stopMeta")).toBeHidden();
  await expect(page.getByText(/xem case study/i)).toHaveCount(0);
  await expect(page.locator(".milestone-panel .upgrade")).toBeVisible();
  await expect(page.locator("#stopStory")).toBeHidden();
  await toggle.click();
  await expect(page.locator("#stopStory li").first()).toBeVisible();
  await expect(page.locator(".stopTeaser")).toBeVisible();
  await toggle.click();
  await expect(page.locator(".stopTeaser")).toBeHidden();
});

test("experience categories and event details", async ({ page }) => {
  await page.goto("/vi");
  await expect(page.locator(".practiceTag")).toHaveText([
    "Sản xuất",
    "Sản xuất",
    "Sản xuất",
    "Sự kiện",
  ]);
  await page.locator(".chapters button").nth(1).click();
  await page.getByRole("button", { name: "Trang 2" }).click();
  const card = page.locator('.pathway a[href$="/work/events"]');
  await expect(card).not.toContainText(/vhunter/i);
  await card.click();
  await expect(page.locator(".detail")).toContainText("VHunter Event");
  await expect(page.locator(".detail")).toContainText("mời thầu");
});

test("Toyota skills and one disclosure per production detail", async ({ page }) => {
  for (const lang of ["vi", "en", "zh"]) {
    await page.goto("/" + lang);
    const skills = page.locator(".productionSkills");
    await expect(skills).toContainText("Safety Dojo");
    await expect(page.locator("#case-studies")).not.toContainText(/mô phỏng|simulated|模拟/i);

    await expect(skills.locator("li")).toHaveCount(3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    for (const slug of ["training", "tpm", "waste"]) {
      await page.goto("/" + lang + "/work/" + slug);
      await expect(page.locator(".detail .note")).toHaveCount(1);
      await expect(page.locator(".detail .note")).toContainText(/bảo mật|confidential|机密/i);
    }
  }
});

test("featured products, image zoom and static journey", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/vi");
  await expect(page.locator(".showcase .productLink")).toHaveCount(featuredProjects.length);
  await expect(page.locator(".showcase .productActions a")).toHaveCount(featuredProjects.length);
  await expect(page.locator(".productLink").first()).toHaveAttribute("href", "/vi/work/response");
  await page.locator(".shotZoom").first().click();
  await expect(page.getByRole("dialog").locator("img")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator(".portraitZoom").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.goto("/vi/journey?stop=teaching");
  await expect(page.locator(".staticJourney article")).toHaveCount(11);
  await expect(page.locator("#stop-teaching")).toBeInViewport();
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("the selected filter survives browser back, and no WebGL still leaves a readable journey", async ({
  page,
}) => {
  await page.goto("/en");
  await page.locator(".filters button").nth(1).click();
  await expect(page.locator(".productLink")).toHaveCount(commercial);
  await page.locator(".tasks .productLink").click();
  await expect(page.locator(".detail")).toContainText("Engineering challenge");
  await page.goBack();
  await expect(page.locator(".productLink")).toHaveCount(commercial);
  await expect(page.locator(".filters button").nth(1)).toHaveAttribute("aria-pressed", "true");
  await page.addInitScript(() => {
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", { value: () => null });
  });
  await page.goto("/en/journey");
  await expect(page.locator(".staticJourney article")).toHaveCount(11);
  await expect(page.locator(".staticJourney")).toContainText("Toyota");
});

test("graduation category and compact architecture on small screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/vi");
  await page.getByRole("button", { name: "Dự án tốt nghiệp", exact: true }).click();
  await expect(page.locator("#projects .project")).toHaveCount(1);
  await expect(page.locator("#projects .project")).toContainText("Marcus Store");
  await page.goto("/vi/work/response");
  await expect(page.locator(".architecture dl").first()).toHaveCSS("display", "grid");
  await expect(page.locator(".detailImage img")).toBeVisible();
  await expect(page.locator(".reader,.quick")).toHaveCount(0);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBeTruthy();
});

test("official repositories and project screenshots", async ({ page }) => {
  for (const [id, repo] of Object.entries({
    store: "DATN-MarcusStore",
    electronics: "Marcus-electronics",
    video: "Marcus-video",
    quiz: "Quiz-clb-sql",
  })) {
    await page.goto("/vi/work/" + id);
    const link = page.locator(".repoLink");
    await expect(link).toHaveAttribute("href", "https://github.com/MarcusTr98/" + repo);
    await expect(link).toHaveAttribute("target", "_blank");
    const gallery = page.locator(".gallery");
    await expect(gallery.locator(".galleryNav img")).toHaveCount(id === "store" ? 7 : 4);
    await gallery.getByRole("button", { name: "Ảnh sau" }).click();
    await expect(gallery.locator("figure img")).toHaveAttribute(
      "src",
      "/products/" + id + "/1.webp",
    );
    if (id === "store") {
      await expect(gallery.locator(".galleryCaption")).toContainText("Marcus AI");
      await gallery.getByRole("button", { name: "Tổng quan quản trị" }).click();
      await expect(gallery.locator("figure img")).toHaveAttribute("src", "/products/store/2.webp");
      await gallery.getByRole("button", { name: "AI Business Analytics" }).click();
      await expect(gallery.locator("figure img")).toHaveAttribute("src", "/products/store/3.webp");
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("ArrowLeft");
    }
    await page.keyboard.press("ArrowLeft");
    await expect(gallery.locator("figure img")).toHaveAttribute(
      "src",
      "/products/" + id + "/0.webp",
    );
    await gallery.locator(".shotZoom").click();
    await expect(page.locator(".imageViewer img")).toBeVisible();
    await page.keyboard.press("Escape");
  }
});
test("side-by-side production comparisons", async ({ page }) => {
  for (const id of ["training", "tpm", "waste"]) {
    await page.goto("/vi/work/" + id);
    const frame = page.frameLocator(".kaizenReport");
    await expect(frame.locator(".pairZoom").first()).toBeAttached();
    for (const pairs of [
      page.locator(".contrast"),
      frame.locator(".grid2,.idea-visuals,.bars,.compare-pair,.result-chart-pair"),
    ]) {
      const aligned = await pairs.evaluateAll(
        (list) =>
          list.length > 0 &&
          list.every((pair) => {
            const [a, b] = Array.from(pair.children, (child) => child.getBoundingClientRect());
            return (
              Math.abs(a.top - b.top) < 2 &&
              a.right <= b.left + 1 &&
              pair.scrollWidth <= pair.clientWidth + 1
            );
          }),
      );
      expect(aligned, id).toBe(true);
    }
  }
});

test("reload starts at the top without breaking direct section links", async ({ page }) => {
  await page.goto("/vi#projects");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100);
  await page.reload();
  await expect(page).toHaveURL(/\/vi$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.locator('a.project[href$="/store"]')).toContainText(
    "Dự án tốt nghiệp tiêu biểu tại FPT Polytechnic Hải Phòng",
  );
  await page.goto("/vi/work/store");
  await expect(page.locator(".storeFeatures")).toContainText("Tư vấn bán hàng");
  await expect(page.locator(".storeFeatures")).toContainText("AI Business Analytics");
  await page.evaluate(() => window.scrollTo({ top: 800, behavior: "instant" }));
  await page.reload();
  await expect(page.locator(".productHead")).toBeInViewport();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test("academic projects scroll one card at a time", async ({ page }) => {
  await page.goto("/vi");
  const rail = page.locator(".projectRail.academic");
  const cards = rail.locator(".project");
  await expect(cards).toHaveCount(academicProjects.length);
  await expect(cards.first()).toBeVisible();
  const next = rail.getByRole("button", { name: "Dự án tiếp theo" });
  const previous = rail.getByRole("button", { name: "Dự án trước" });
  await expect(previous).toBeDisabled();
  await next.click();
  await expect
    .poll(() =>
      rail
        .locator(".cards")
        .evaluate((el) =>
          Math.abs(
            el.scrollLeft -
              (el.children[1] as HTMLElement).offsetLeft +
              (el.children[0] as HTMLElement).offsetLeft,
          ),
        ),
    )
    .toBeLessThan(2);
  await previous.click();
  await expect.poll(() => rail.locator(".cards").evaluate((el) => el.scrollLeft)).toBeLessThan(2);
  expect(
    await cards.evaluateAll(
      (nodes) => new Set(nodes.map((n) => n.getBoundingClientRect().top)).size,
    ),
  ).toBe(1);
});
test("LAN simulation and featured civil defence", async ({ page }) => {
  await page.goto("/vi");
  await expect(page.locator(".hero")).not.toContainText(/Bảy năm|15 → 7/);
  await page.locator(".tasks .productLink").click();
  const demo = page.locator(".taskDemo");
  for (const label of ["Chờ xác nhận", "Đang kiểm tra", "Chờ duyệt", "Đã duyệt", "Chưa giao"]) {
    await demo.getByRole("button").click();
    await expect(demo.getByRole("status")).toContainText(label);
  }
});
test("civil defence gallery, event card and FPT rail", async ({ page, isMobile }) => {
  await page.goto("/vi");
  const featured = page.locator(".projectRail.featured");
  await expect(featured.locator(".showcase")).toHaveCount(featuredProjects.length);
  await expect(featured.locator(".phoneFrame")).toHaveCount(
    featuredProjects.filter((p) => p.mobile?.length).length,
  );
  await expect(page.locator(".academic .phoneFrame")).toHaveCount(
    academicProjects.filter((p) => p.mobile?.length).length,
  );
  const next = featured.getByRole("button", { name: "Dự án tiếp theo" });
  const back = featured.getByRole("button", { name: "Dự án trước" });
  await expect(back).toBeDisabled();
  await next.click();
  await expect(back).toBeEnabled();
  await back.click();
  await expect(back).toBeDisabled();
  await expect(page.locator(".practice.events")).toHaveAttribute("href", "/vi/work/events");
  await expect(page.locator(".railHeading")).toContainText("FPT Polytechnic");
  expect(
    await page
      .locator(".projectRail.academic .cards")
      .evaluate(
        (el) =>
          [...el.children].filter(
            (c) => c.getBoundingClientRect().right <= el.getBoundingClientRect().right + 1,
          ).length,
      ),
  ).toBe(isMobile ? 1 : 3);
  await page.locator(".response .productLink").click();
  await expect(page.locator(".galleryNav img")).toHaveCount(6);
  await page.locator(".galleryNav button").last().click();
  await expect(page.locator(".galleryCaption")).toContainText("Cổng thông tin");
});
test("interactive rescue and USB simulations", async ({ page }) => {
  for (const [id, labels] of [
    ["response", ["Đã tiếp nhận", "Đội 01 đang đến", "Đội 01 đã đến", "Chờ tiếp nhận"]],
    ["sentry", ["Phát hiện thiết bị lạ", "Đã yêu cầu khóa màn hình", "USB 01", "Đang theo dõi"]],
  ] as const) {
    await page.goto("/vi/work/" + id);
    const demo = page.locator(".taskDemo");
    for (const label of labels) {
      await demo.getByRole("button").click();
      await expect(demo.getByRole("status")).toContainText(label);
    }
  }
});
test("mobile mockups and migration histories", async ({ page }) => {
  test.setTimeout(60000);
  for (const id of ["money", "mastery", "store", "electronics", "video", "quiz", "response"]) {
    await page.goto("/vi/work/" + id);
    await page.locator(".devices button").last().click();
    const phones = page.locator(".phoneStage img");
    await expect(phones).toHaveCount(2);
    await expect(phones.last()).toHaveAttribute("src", "/products/" + id + "/mobile/1.webp");
    const phone = phones.first();
    await expect(phone).toHaveAttribute("src", "/products/" + id + "/mobile/0.webp");
    await expect
      .poll(() => phone.evaluate((node) => (node as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
    for (const i of id === "store" || id === "money" ? [1, 2, 3] : [1, 2]) {
      await page.locator(".phoneControls button").last().click();
      await expect(phone).toHaveAttribute("src", "/products/" + id + "/mobile/" + i + ".webp");
      await expect
        .poll(() => phone.evaluate((node) => (node as HTMLImageElement).naturalWidth))
        .toBeGreaterThan(0);
    }
    await page.locator(".devices button").first().click();
    await expect(page.locator(".detailImage")).toBeVisible();
  }
  for (const id of ["tasks", "sentry"]) {
    await page.goto("/vi/work/" + id);
    await expect(page.locator(".devices")).toHaveCount(0);
    await expect(page.locator(".migration")).toContainText(
      id === "tasks" ? "Go · Wails" : "C# · .NET 10",
    );
  }
});
test("hero contact and floating return", async ({ page }) => {
  await page.goto("/vi");
  await expect(page.locator(".backTop")).toHaveCount(0);
  await page.locator(".heroActions a[href='#contact']").click();
  await expect(page.locator("#contact")).toBeInViewport();
  await page.locator(".backTop").click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});
test("production rail follows the product layout", async ({ page }) => {
  await page.goto("/vi");
  const rail = page.locator(".projectRail.production");
  await expect(rail.locator(".practice")).toHaveCount(4);
  const widths = await page
    .locator(".featured .cards > :first-child,.production .cards > :first-child")
    .evaluateAll((items) => items.map((el) => el.getBoundingClientRect().width));
  expect(Math.abs(widths[0] - widths[1])).toBeLessThan(1);
  await rail.locator(".railActions button").last().click();
  await expect(rail.locator(".practice").nth(1)).toBeInViewport({ ratio: 0.5 });
  await expect
    .poll(() => rail.locator(".cards").evaluate((el) => el.scrollLeft))
    .toBeGreaterThan(10);
});
test("hero alignment and rail position across viewport sizes", async ({ page }) => {
  await page.goto("/vi");
  for (const width of [320, 390, 574, 760, 768, 806, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator(".production .railHint > span").first()).toHaveText(
      width < 761 ? "1 / 4" : width < 980 ? "1–2 / 4" : "1–3 / 4",
    );
    if (width > 760) {
      const rects = await page
        .locator(".hero > :is(.intro,.ride)")
        .evaluateAll((els) =>
          els.map((el) => [el.getBoundingClientRect().top, el.getBoundingClientRect().height]),
        );
      expect(rects[0]).toEqual(rects[1]);
    } else {
      for (const selector of [".hero > :is(.intro,.ride)", ".chapters button"]) {
        const widths = await page
          .locator(selector)
          .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().width));
        expect(new Set(widths).size).toBe(1);
      }
      await expect(page.locator("#about .stops")).toBeHidden();
      await expect(page.locator(".chapters .mobileStop")).toHaveCount(3);
    }
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width);
  }
});

test("mobile chapter hints and last card borders", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/vi");
  for (const width of [320, 390, 555]) {
    await page.setViewportSize({ width, height: 812 });
    const buttons = page.locator(".chapters button");
    for (let i = 0; i < 3; i++) {
      await buttons.nth(i).click();
      await expect(page.locator(".chapterHint:visible")).toHaveCount(1);
      await expect(buttons.nth(i)).toHaveAttribute("aria-pressed", "true");
    }
    await page.keyboard.press("Escape");
    await expect(page.locator(".chapterHint:visible")).toHaveCount(0);
    for (const track of await page.locator(".projectRail .cards").all()) {
      await track.evaluate((e) => e.scrollTo({ left: e.scrollWidth, behavior: "instant" }));
      await expect
        .poll(() =>
          track.evaluate((e) => {
            const box = e.getBoundingClientRect(),
              card = e.lastElementChild!.getBoundingClientRect();
            return Math.min(
              box.right - card.right,
              box.bottom - card.bottom,
              card.left - box.left,
              card.top - box.top,
            );
          }),
        )
        .toBeGreaterThan(1);
    }
  }
});
