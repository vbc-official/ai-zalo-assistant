import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-zalo-assistant",
  "title": "AI Zalo Assistant - Draft customer support replies for Zalo OA and chat | Soạn câu trả lời cho khách hàng trên Zalo",
  "description": "Draft customer support replies for Zalo OA and chat. Soạn câu trả lời cho khách hàng trên Zalo. Target: Customer Support / Đội chăm sóc khách hàng.",
  "prompts": [
    "Khách hàng nhắn tin qua Zalo OA hoặc Zalo cá nhân hỏi thông tin sản phẩm, giá bán, phí vận chuyển, tồn kho hoặc chính sách bảo hành",
    "Cần soạn kịch bản tư vấn chốt đơn nhanh, gửi link thanh toán/xác nhận địa chỉ giao hàng",
    "Xử lý các tình huống nhạy cảm: khách phàn nàn giao trễ, hàng lỗi, yêu cầu đổi trả/hoàn tiền hoặc đánh giá tiêu cực"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
