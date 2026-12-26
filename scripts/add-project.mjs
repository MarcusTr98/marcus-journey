import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { format, resolveConfig } from "prettier";

const [slug, category = "commercial"] = process.argv.slice(2);
const categories = ["commercial", "community", "academic", "graduation"];
if (!slug || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(slug) || !categories.includes(category)) {
  console.error("npm run project:add -- ten-du-an [" + categories.join("|") + "]");
  process.exit(1);
}
const root = "src/data/projects";
const file = join(root, slug + ".ts");
const images = join("public/products", slug);
const registry = join(root, "catalog.ts");
const source = readFileSync(registry, "utf8");
const name = "p_" + slug.replaceAll("-", "_");
if (
  existsSync(file) ||
  existsSync(images) ||
  source.includes('from "./' + slug + '"') ||
  ["events", "training", "waste", "tpm", "mobile"].includes(slug)
) {
  console.error("Mã dự án đã tồn tại hoặc được dành riêng.");
  process.exit(1);
}
if (!source.trimEnd().endsWith("];"))
  throw new Error("Kiểm tra cấu trúc catalog.ts trước khi thêm dự án.");
const newCatalog =
  "import " + name + ' from "./' + slug + '";\n' + source.trimEnd().slice(0, -2) + name + ",\n];";
const draft = `import type {ProjectDefinition} from "./types";

const project:ProjectDefinition=t=>({
 id:"${slug}",
 published:false,
 category:"${category}",
 title:"${slug}",
 date:"${new Date().getFullYear()}",
 stack:[],
 intro:t("Mô tả ngắn","Short description","项目简介"),
 // role: "Full-Stack Developer",
 // url: "https://example.com",
 // gallery: [t("Tổng quan","Overview","概览")],
 // mobile: [t("Trang chủ","Home","首页")],
});
export default project;
`;
const options = { ...(await resolveConfig(file)), filepath: file };
const content = await format(draft, options);
const updated = await format(newCatalog, options);
mkdirSync(images);
writeFileSync(file, content, { flag: "wx" });
writeFileSync(registry, updated);
console.log(
  "Đã tạo bản nháp",
  file,
  "\nThêm ảnh",
  join(images, "cover.webp"),
  "và đặt published thành true khi sẵn sàng.",
);
