import { test, expect } from "@playwright/test";
test("Vietnamese landing, commercial links and timeline", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/vi$/);
  await expect(page.locator("h1")).toHaveText("Marcus Tran.");
  await expect(page.locator("#projects .project")).toHaveCount(8);
  await page.getByRole("button", { name: "Thương mại" }).click();
  await expect(page.locator("#projects .project")).toHaveCount(3);
  await expect(page.locator("#case-studies a")).toHaveCount(6);
  await expect(page.locator(".pathway")).toContainText("Toyota Boshoku");
  await expect(page.locator(".pathway")).toContainText("Số liệu mô phỏng");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBeTruthy();
  await page.locator("#projects a").first().click();
  await expect(page.locator("article")).toContainText("Wails");
  await expect(page.locator("article a.cta")).toHaveAttribute("href", /giao-viec-nhanh\//);
});
test("themes persist across localized detail pages", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("button", { name: "Dark", exact: true })).toHaveCount(0);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Monochrome" }).click();
  await page.goto("/zh/work/training");
  await expect(page.locator("main")).toHaveCSS("filter", "grayscale(1)");
  await expect(page.locator("article")).toContainText("模拟");
  await page.goto("/cases/usb-guardian.en.html");
  await expect(page.locator("article")).toContainText(".NET 10");
});
test("CV preview and download", async ({ page }) => {
  await page.goto("/vi");
  await page.getByRole("button", { name: "Đơn sắc" }).click();
  await page.getByRole("button", { name: "Tải CV", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("tab")).toHaveCount(3);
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
