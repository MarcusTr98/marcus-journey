import type { Language } from "@/types";
import { translator, type portfolio } from "@/data/portfolio";
import TechLogo from "./TechLogo";
import { Monitor, Server, Database, Network, ShieldCheck, Blocks } from "lucide-react";

export type Project = ReturnType<typeof portfolio>["projects"][number];
type Layer = [typeof Monitor, string, number[]];

export function Flow({ p, language }: { p: Project; language: Language }) {
  const t = translator(language);
  const ui = t("Giao diện", "Interface", "界面");
  const data = t("Lưu trữ dữ liệu", "Data storage", "数据存储");
  const security = t("Xác thực & phân quyền", "Identity & access", "身份与权限");
  const live = t("Kết nối thời gian thực", "Live connections", "实时连接");
  const api = t("Máy chủ ứng dụng", "Application server", "应用服务器");
  const systems: Record<string, [string, Layer[]]> = {
    response: [
      t("Bản đồ web cập nhật theo thời gian thực", "Real-time web mapping", "实时地图系统"),
      [
        [Monitor, t("Bản đồ & giao diện web", "Map & web interface", "地图与网页"), [3, 0, 5]],
        [Server, t("API & kiểm tra dữ liệu", "API & validation", "接口与校验"), [1, 7]],
        [Database, data, [2]],
        [Network, t("Cập nhật & thông báo", "Updates & notifications", "更新与通知"), [4, 6]],
      ],
    ],
    tasks: [
      t("Ứng dụng Windows trong mạng nội bộ", "Windows application on a LAN", "局域网桌面应用"),
      [
        [Monitor, ui, [1, 2, 5, 6]],
        [Network, t("Cầu nối giao diện và mã Go", "Desktop bridge to Go", "桌面桥接"), [3]],
        [Server, t("Xử lý nghiệp vụ", "Business logic", "业务逻辑"), [0]],
        [Database, data, [4]],
        [Blocks, t("Báo cáo & tài liệu", "Reports & documents", "报表与文档"), [7, 8]],
      ],
    ],
    sentry: [
      t("Giám sát thiết bị trên Windows", "Windows device monitoring", "Windows 设备监控"),
      [
        [Monitor, t("Giao diện & khay hệ thống", "Desktop & system tray", "桌面与托盘"), [2, 3]],
        [ShieldCheck, t("Chính sách thiết bị", "Device policies", "设备策略"), [0, 1]],
        [Server, t("Dịch vụ chạy nền", "Background service", "后台服务"), [4]],
        [Network, t("Sự kiện thiết bị Windows", "Windows device events", "设备事件"), [5]],
      ],
    ],
    store: [
      t("Nền tảng thương mại điện tử", "Commerce platform", "电商平台"),
      [
        [Monitor, t("Giao diện & trạng thái", "Interface & state", "界面与状态"), [2, 4]],
        [ShieldCheck, security, [7, 8]],
        [Server, api, [1, 0]],
        [Database, data, [3]],
        [Network, live, [5]],
        [Blocks, t("AI, hình ảnh & bản đồ", "AI, media & maps", "AI、媒体与地图"), [6, 9, 10]],
      ],
    ],
    electronics: [
      t("Cửa hàng web & quản trị", "Web store & administration", "网店与管理"),
      [
        [Monitor, t("Giao diện & biểu đồ", "Interface & charts", "界面与图表"), [2, 6]],
        [Network, t("Kết nối API & xác thực", "API client & authentication", "接口与认证"), [5, 4]],
        [Server, api, [1, 0]],
        [Database, data, [3]],
      ],
    ],
    video: [
      t("Website video kết xuất trên máy chủ", "Server-rendered video site", "服务器渲染视频网站"),
      [
        [Monitor, ui, [2]],
        [Server, api, [1, 0]],
        [
          Database,
          t("Ánh xạ & lưu trữ dữ liệu", "Persistence & mapping", "数据映射与存储"),
          [4, 3],
        ],
        [Network, live, [5]],
        [ShieldCheck, t("Băm mật khẩu", "Password hashing", "密码哈希"), [6]],
        [Blocks, t("Kiểm thử", "Testing", "测试"), [7]],
      ],
    ],
    quiz: [
      t("Ứng dụng web kết nối Firebase", "Firebase-backed web app", "Firebase 网页应用"),
      [
        [Monitor, ui, [0]],
        [
          Blocks,
          t("Xử lý bài thi trên trình duyệt", "Quiz logic in the browser", "浏览器答题逻辑"),
          [1],
        ],
        [
          Database,
          t("Dữ liệu thi & bảng xếp hạng", "Quiz data & leaderboard", "答题数据与排名"),
          [2],
        ],
        [Server, t("Công cụ đóng gói", "Build tooling", "构建工具"), [3]],
      ],
    ],
  };
  const system = systems[p.id];
  if (!system) return null;
  const [title, layers] = system;
  return (
    <section className="architecture">
      <h3>
        <Network size={22} aria-hidden />
        {title}
      </h3>
      <dl>
        {layers.map(([Icon, label, indices]) => (
          <div key={label}>
            <dt>
              <Icon size={20} />
              {label}
            </dt>
            <dd>
              {indices.map((index) => (
                <span key={index}>
                  <TechLogo name={p.stack[index]} />
                  {p.stack[index]}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
