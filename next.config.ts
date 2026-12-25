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
