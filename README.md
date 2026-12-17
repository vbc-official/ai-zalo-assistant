# AI Zalo Assistant (`AI-21`)

> **Soạn câu trả lời cho khách hàng trên Zalo.** — Dành cho **Đội chăm sóc khách hàng** | Phân nhóm: **Việt Nam** | Danh mục: `E-commerce, Automation, Made for Vietnam`

Soạn câu trả lời cho khách hàng trên Zalo.

---

## Khi nào sử dụng (When to Use)

- Khách hàng nhắn tin qua Zalo OA hoặc Zalo cá nhân hỏi thông tin sản phẩm, giá bán, phí vận chuyển, tồn kho hoặc chính sách bảo hành.
- Cần soạn kịch bản tư vấn chốt đơn nhanh, gửi link thanh toán/xác nhận địa chỉ giao hàng.
- Xử lý các tình huống nhạy cảm: khách phàn nàn giao trễ, hàng lỗi, yêu cầu đổi trả/hoàn tiền hoặc đánh giá tiêu cực.
- Cần thiết kế mẫu tin nhắn **ZNS (Zalo Notification Service)** thông báo xác nhận đơn, giao hàng thành công, nhắc lịch hẹn hoặc tái mua hàng.
- Cần xây dựng bộ **auto-reply**, gắn thẻ phân loại khách hàng (tags) và chuỗi tin nhắn **follow-up** sau 24h–72h nếu khách chưa phản hồi.

## Quy trình thực hiện (Workflow)

1. **Phân tích ngữ cảnh & cảm xúc khách hàng**:
2. **Chọn đúng văn phong & độ dài chuẩn Zalo**:
3. **Soạn 2–3 phương án phản hồi**:
4. **Đính kèm ZNS & Auto-reply Tags (nếu phù hợp)**:
5. **Rà soát tuân thủ Zalo OA / ZNS**:

## Tài liệu bên trong

- [skills/ai-zalo-assistant/SKILL.md](./skills/ai-zalo-assistant/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-zalo-assistant/references/templates.md](./skills/ai-zalo-assistant/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-zalo-assistant.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-zalo-assistant/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-zalo-assistant\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-zalo-assistant/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-zalo-assistant/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
