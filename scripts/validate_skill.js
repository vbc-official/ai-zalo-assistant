#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
