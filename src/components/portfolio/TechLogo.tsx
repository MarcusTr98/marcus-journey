import Image from "next/image";
import {
  Bot,
  Cloud,
  Rocket,
  Workflow,
  CodeXml,
  GitBranch,
  FlaskConical,
  Terminal,
  Send,
  Braces,
  Sparkles,
  Bell,
  FileSpreadsheet,
  FileText,
  KeyRound,
  Radio,
  Cable,
} from "lucide-react";
const logos: Record<string, string> = {
  GitHub: "github",
  Java: "java",
  "Spring Boot": "springboot",
  Go: "go",
  "Node.js": "nodejs",
  Vue: "vuejs",
  React: "react",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
  "C#": "csharp",
  ".NET": "dotnetcore",
  WPF: "windows11",
  Wails: "wails",
  PostgreSQL: "postgresql",
  "SQL Server": "microsoftsqlserver",
  SQLite: "sqlite",
  PrimeVue: "primevue",
  "Windows Forms": "windows11",
  "Windows Service": "windows11",
  WMI: "windows11",
  JavaScript: "javascript",
  Leaflet: "leaflet",
  Vite: "vitejs",
  Zod: "zod",
  HTML: "html5",
  CSS: "css3",
  "GitHub Pages": "github",
  Pinia: "pinia",
  Gemini: "googlegemini",
  "Spring Security": "springsecurity",
  JWT: "jwt",
  Cloudinary: "cloudinary",
  Axios: "axios",
  "Chart.js": "chartjs",
  "Jakarta Servlet": "java",
  JSP: "java",
  Hibernate: "hibernate",
  JUnit: "junit",
  Firebase: "firebase",
};
const symbols: Record<string, typeof Bell> = {
  "AI Agents": Bot,
  Codex: Terminal,
  "Ứng dụng AI": Sparkles,
  "AI apps": Sparkles,
  "AI 应用": Sparkles,
  Vercel: Rocket,
  Render: Cloud,
  "CI/CD": Workflow,
  "Cloud DB": Cloud,
  Postman: Send,
  "REST API": Braces,
  Playwright: FlaskConical,
  Git: GitBranch,
  IDE: CodeXml,
  Excelize: FileSpreadsheet,
  "Go PDF": FileText,
  SSE: Radio,
  "Web Push": Bell,
  WebSocket: Cable,
  BCrypt: KeyRound,
};
export default function TechLogo({ name }: { name: string }) {
  const key = name.replace(/ \d+$/, "");
  const Symbol = symbols[key];
  if (Symbol) return <Symbol size={15} aria-hidden />;
  return logos[key] ? (
    <Image
      className="techLogo"
      src={"/tech/" + logos[key] + ".svg"}
      width={15}
      height={15}
      alt=""
      unoptimized
    />
  ) : null;
}
