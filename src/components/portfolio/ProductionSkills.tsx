import type { Language } from "@/types";
import { translator } from "@/data/portfolio";
import { ShieldCheck, ChartNoAxesCombined, Settings2 } from "lucide-react";

export default function ProductionSkills({ language }: { language: Language }) {
  const t = translator(language);
  const outcomes = [
    [
      ShieldCheck,
      "Zero Defect",
      t(
        "Chuẩn hóa thao tác, giữ tỷ lệ lỗi nghiêm trọng dưới 0,01%.",
        "Standardized work kept critical defects below 0.01%.",
        "通过标准作业将严重缺陷率控制在 0.01% 以下。",
      ),
    ],
    [
      ChartNoAxesCombined,
      "QCC & Kaizen",
      t(
        "Phân tích nguyên nhân gốc, giảm khoảng 30% lãng phí.",
        "Root cause analysis helped cut waste by about 30%.",
        "通过根因分析减少约 30% 的浪费。",
      ),
    ],
    [
      Settings2,
      "TPM & Safety Dojo",
      t(
        "Sự cố thiết bị giảm 50%, thời gian đào tạo từ 15 ngày còn 7 ngày.",
        "Equipment incidents fell 50% and training went from 15 days to 7.",
        "设备故障减少 50%，培训由 15 天缩短至 7 天。",
      ),
    ],
  ] as const;
  return (
    <div className="productionSkills">
      <ul>
        {outcomes.map(([Icon, title, text]) => (
          <li key={title}>
            <Icon size={16} aria-hidden />
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="methodTags">
        {["7 QC Tools", "PDCA", "5 Why", "5S", "Kanban"].map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </div>
  );
}
