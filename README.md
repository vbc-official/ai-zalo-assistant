# AI Zalo Assistant

> **EN:** Draft customer support replies for Zalo OA and chat | **VI:** Soạn câu trả lời cho khách hàng trên Zalo
> **Target Users / Đối tượng:** Customer Support / Đội chăm sóc khách hàng | **Group:** Việt Nam | **Categories:** `E-commerce, Automation, Made for Vietnam`

Draft customer support replies for Zalo OA and chat. Soạn câu trả lời cho khách hàng trên Zalo.

---

## When to Use / Khi nào sử dụng

- Khách hàng nhắn tin qua Zalo OA hoặc Zalo cá nhân hỏi thông tin sản phẩm, giá bán, phí vận chuyển, tồn kho hoặc chính sách bảo hành.
- Cần soạn kịch bản tư vấn chốt đơn nhanh, gửi link thanh toán/xác nhận địa chỉ giao hàng.
- Xử lý các tình huống nhạy cảm: khách phàn nàn giao trễ, hàng lỗi, yêu cầu đổi trả/hoàn tiền hoặc đánh giá tiêu cực.
- Cần thiết kế mẫu tin nhắn **ZNS (Zalo Notification Service)** thông báo xác nhận đơn, giao hàng thành công, nhắc lịch hẹn hoặc tái mua hàng.
- Cần xây dựng bộ **auto-reply**, gắn thẻ phân loại khách hàng (tags) và chuỗi tin nhắn **follow-up** sau 24h-72h nếu khách chưa phản hồi.

## Workflow / Quy trình thực hiện

1. **Phân tích ngữ cảnh & cảm xúc khách hàng**:
2. **Chọn đúng văn phong & độ dài chuẩn Zalo**:
3. **Soạn 2-3 phương án phản hồi**:
4. **Đính kèm ZNS & Auto-reply Tags (nếu phù hợp)**:
5. **Rà soát tuân thủ Zalo OA / ZNS**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-zalo-assistant/SKILL.md](./skills/ai-zalo-assistant/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-zalo-assistant/references/templates.md](./skills/ai-zalo-assistant/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-zalo-assistant.git
```

### Antigravity (Plugin)
Copy `ai-zalo-assistant/` into your plugins directory / Chép thư mục `ai-zalo-assistant/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-zalo-assistant\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-zalo-assistant/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-zalo-assistant/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-zalo-assistant/SKILL.md` and bilingual templates in `skills/ai-zalo-assistant/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Khách hàng nhắn tin qua Zalo OA hoặc Zalo cá nhân hỏi thông tin sản phẩm, giá bán, phí vận chuyển, tồn kho hoặc chính sách bảo hành"*
- *"Cần soạn kịch bản tư vấn chốt đơn nhanh, gửi link thanh toán/xác nhận địa chỉ giao hàng"*
- *"Xử lý các tình huống nhạy cảm: khách phàn nàn giao trễ, hàng lỗi, yêu cầu đổi trả/hoàn tiền hoặc đánh giá tiêu cực"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
