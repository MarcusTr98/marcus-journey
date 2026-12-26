import type { NextConfig } from "next";
const legacyCases = {
  "lean-sweep": "waste",
  "train-to-role": "training",
  "tpm-handover": "tpm",
  "tpm-machine-tools": "tpm",
  "lan-task-system": "tasks",
  "usb-guardian": "sentry",
  "marcus-store": "store",
  "marcus-electronics": "electronics",
  "marcus-video": "video",
};
const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: process.cwd(),
  // Old links in shared posts and cached pages still resolve after regrouping images.
  async rewrites() {
    const mobile = ["store", "electronics", "video", "quiz", "mastery", "response"];
    return [
      ...["tasks", "sentry", "mastery", "response"].flatMap((id) => [
        {
          source: "/products/" + id + ".webp",
          destination: "/products/" + id + (id === "response" ? "/social.webp" : "/cover.webp"),
        },
        { source: "/products/" + id + "-card.webp", destination: "/products/" + id + "/card.webp" },
      ]),
      { source: "/products/response/map-card.webp", destination: "/products/response/card.webp" },
      ...mobile.flatMap((id) =>
        ["", "-small", "-1", "-2", ...(id === "store" ? ["-3"] : [])].map((suffix) => ({
          source: "/products/mobile/" + id + suffix + ".webp",
          destination:
            "/products/" +
            id +
            "/mobile/" +
            (suffix === "-small" ? "card" : suffix.slice(1) || "0") +
            ".webp",
        })),
      ),
    ];
  },
  async redirects() {
    return [
      ...Object.entries(legacyCases).flatMap(([old, id]) =>
        ["vi", "en"].map((lang) => ({
          source: "/cases/" + old + (lang === "en" ? ".en" : "") + ".html",
          destination: "/" + lang + "/work/" + id,
          permanent: false,
        })),
      ),
      ...["programming", "digital-technology"].map((id) => ({
        source: "/:lang(vi|en|zh)/:section(teaching|work)/" + id,
        destination: "/:lang#case-studies",
        permanent: false,
      })),
    ];
  },
};
export default nextConfig;
