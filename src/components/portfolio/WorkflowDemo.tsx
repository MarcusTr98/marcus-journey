import { Check, RadioTower, Usb, ClipboardCheck, ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { translator } from "@/data/portfolio";
import type { Language } from "@/types";
export function WorkflowDemo({
  language,
  id,
}: {
  language: Language;
  id: "tasks" | "sentry" | "response";
}) {
  const t = translator(language);
  const [step, setStep] = useState(0);
  const reset = t("Thử lại", "Replay", "重试");
  const states =
    id === "response"
      ? [
          [
            t("Chờ tiếp nhận", "Awaiting intake", "等待受理"),
            t("Tiếp nhận tin", "Accept report", "接报"),
          ],
          [
            t("Đã tiếp nhận", "Report accepted", "已受理"),
            t("Điều đội 01", "Dispatch team 01", "派遣一队"),
          ],
          [
            t("Đội 01 đang đến", "Team 01 en route", "一队在路上"),
            t("Xác nhận đã đến", "Confirm arrival", "确认抵达"),
          ],
          [t("Đội 01 đã đến", "Team 01 on site", "一队已抵达"), reset],
        ]
      : id === "sentry"
        ? [
            [
              t("Đang theo dõi", "Monitoring", "监控中"),
              t("Cắm USB mẫu", "Insert test USB", "插入测试 USB"),
            ],
            [
              t("Phát hiện thiết bị lạ", "Unknown device detected", "发现未知设备"),
              t("Xem cảnh báo", "View alert", "查看警报"),
            ],
            [
              t(
                "Đã yêu cầu khóa màn hình và ngắt mạng",
                "Lock and network isolation requested",
                "已请求锁屏并断网",
              ),
              t("Rút USB lạ cuối cùng", "Remove last unknown drive", "拔出最后一个陌生设备"),
            ],
            [
              t("USB 01 · Đã khôi phục mạng", "USB 01 · Network restored", "USB 01 · 已恢复网络"),
              reset,
            ],
          ]
        : [
            [t("Chưa giao", "Unassigned", "待分配"), t("Giao cho An", "Assign to An", "分配给安")],
            [
              t("An · Chờ xác nhận", "An · Pending acceptance", "安 · 待确认"),
              t("Nhận việc", "Accept", "接单"),
            ],
            [
              t("An · Đang kiểm tra", "An · Checking", "安 · 检查中"),
              t("Báo hoàn thành", "Submit report", "提交完成报告"),
            ],
            [
              t("An · Chờ duyệt", "An · Awaiting review", "安 · 待审核"),
              t("Duyệt", "Approve", "批准"),
            ],
            [t("Đã duyệt ✓", "Approved ✓", "已批准 ✓"), t("Thử lại", "Replay", "重试")],
          ];
  const Icon = id === "response" ? RadioTower : id === "tasks" ? ClipboardCheck : Usb;
  return (
    <div className="taskDemo" data-scenario={id}>
      <Icon size={32} aria-hidden />
      <div>
        <small>
          {t("Mô phỏng", "Simulation", "模拟")} ·{" "}
          {id === "response" ? "SOS" : id === "tasks" ? "LAN" : "USB"} / 01
        </small>
        <b>
          {id === "response"
            ? t("Yêu cầu hỗ trợ tại khu A", "Assistance request in zone A", "A 区求助")
            : id === "sentry"
              ? t("Kiểm soát thiết bị lạ", "Unknown device control", "陌生设备管理")
              : t("Kiểm tra máy đầu ca", "Check equipment at shift start", "班前设备检查")}
        </b>
      </div>
      <ol className="processTrack">
        {states.map(([text], i) => (
          <li key={i} aria-current={i === step ? "step" : undefined} data-done={i < step}>
            <span>{i < step ? <Check size={16} /> : i + 1}</span>
            {text}
          </li>
        ))}
      </ol>
      <div role="status">{states[step][0]}</div>
      <button className="cta" onClick={() => setStep((step + 1) % states.length)}>
        {states[step][1]}
        {step === states.length - 1 ? <RotateCcw size={16} /> : <ArrowRight size={16} />}
      </button>
    </div>
  );
}
