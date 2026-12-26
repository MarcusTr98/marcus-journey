import type { Language } from "@/types";
import { translator } from "@/data/portfolio";

const quality =
  "Lean Six Sigma|DMAIC|7 QC Tools|QCC|PDCA|5 Whys|Fishbone|Pareto|5W1H|Q-Point|Check Sheet|Standard Work".split(
    "|",
  );
const operations =
  "TPM|Plan/Kanban|Takt/Cycle Time|Line Balancing|ERP/SAP/MES|Andon|5S|KYT|Safety Dojo|ISO 9001|IATF 16949".split(
    "|",
  );

export default function ProductionSkills({ language }: { language: Language }) {
  const t = translator(language);
  const groups = [
    [t("Chất lượng & cải tiến", "Quality & improvement", "质量与改善"), quality],
    [t("Sản xuất & an toàn", "Production & safety", "生产与安全"), operations],
  ] as const;
  return (
    <div className="productionSkills">
      <ul>
        <li>
          {t(
            "Tôi chuẩn hóa thao tác, dùng Check Sheet, Pareto và Q-Point để kiểm soát tỷ lệ lỗi nghiêm trọng dưới 0,01%.",
            "I standardized work and used Check Sheets, Pareto analysis and Q-Points to keep critical defects below 0.01%.",
            "通过作业标准化、检查表、帕累托分析和 Q-Point，将严重缺陷率控制在 0.01% 以下。",
          )}
        </li>
        <li>
          {t(
            "Với nhóm QCC, tôi dùng 5W1H và 5 Why để tìm nguyên nhân và cải tiến quy trình, giảm khoảng 30% lãng phí vận hành.",
            "In quality circles, I used 5W1H and the Five Whys to identify root causes and cut operational waste by about 30%.",
            "在 QCC 活动中运用 5W1H 和五问法查找根因，减少约 30% 的运营浪费。",
          )}
        </li>
        <li>
          {t(
            "Tôi theo dõi KPI, triển khai TPM, 5S, Safety Dojo và Plan/Kanban. Sự cố thiết bị giảm 50%, thời gian đào tạo từ 15 ngày còn 7 ngày.",
            "I tracked KPIs and worked with TPM, 5S, Safety Dojo and Plan/Kanban. Equipment incidents fell by 50% and training went from 15 days to 7.",
            "负责 KPI 报告，推进 TPM、5S、Safety Dojo 和 Plan/Kanban。设备故障减少 50%，培训从 15 天缩短至 7 天。",
          )}
        </li>
      </ul>
      {groups.map(([name, skills]) => (
        <details key={name}>
          <summary>
            {name} · {skills.length}
          </summary>
          <div>
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
