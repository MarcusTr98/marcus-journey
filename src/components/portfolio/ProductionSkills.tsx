import type { Language } from "@/types";
import { translator } from "@/data/portfolio";

export default function ProductionSkills({ language }: { language: Language }) {
  const t = translator(language);
  return (
    <div className="productionSkills">
      <ul>
        <li>
          <strong>Zero Defect</strong> ·{" "}
          {t(
            "Chuẩn hóa thao tác và kiểm soát chất lượng bằng 7 QC Tools, giữ tỷ lệ lỗi nghiêm trọng dưới 0,01%.",
            "Standard work and the seven quality tools kept critical defects below 0.01%.",
            "通过标准作业和七大质量工具，将严重缺陷率控制在 0.01% 以下。",
          )}
        </li>
        <li>
          <strong>QCC & Kaizen</strong> ·{" "}
          {t(
            "Phân tích nguyên nhân gốc và cải tiến quy trình, giảm khoảng 30% lãng phí.",
            "Root cause analysis and process improvements cut waste by about 30%.",
            "分析根因并改善流程，减少约 30% 的浪费。",
          )}
        </li>
        <li>
          <strong>TPM & Safety Dojo</strong> ·{" "}
          {t(
            "Giảm 50% sự cố thiết bị, rút ngắn đào tạo từ 15 xuống 7 ngày.",
            "Equipment failures fell 50% and training dropped from 15 days to 7.",
            "设备故障减少 50%，培训由 15 天缩短至 7 天。",
          )}
        </li>
      </ul>
    </div>
  );
}
