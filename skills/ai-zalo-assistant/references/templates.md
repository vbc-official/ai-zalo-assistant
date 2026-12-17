# Tài liệu mẫu Zalo CSKH & ZNS (Templates & Worked Example)

## Template 1: Kịch bản tư vấn & chốt đơn trên Zalo

```text
[Chào & Xác nhận nhu cầu]
Dạ em chào Anh/Chị {{customer_name}}, cảm ơn Anh/Chị đã quan tâm đến {{product_name}} bên em ạ.

[Trả lời trọng tâm giá & ưu đãi]
Hiện mẫu này bên em đang có giá {{price}}đ. Hôm nay đặt hàng Anh/Chị được {{promo_detail}} (miễn phí ship toàn quốc / tặng kèm...).

[Chốt bước tiếp theo]
Không biết Anh/Chị đang muốn lấy màu/size nào để em kiểm tra kho và giữ ưu đãi cho mình luôn ạ?
```

### Tin nhắn xác nhận đơn hàng (Gửi ngay sau khi khách chốt)
```text
Dạ em xác nhận đơn hàng của Anh/Chị {{customer_name}} gồm:
- Sản phẩm: {{product_name}} ({{variant}})
- Tổng thanh toán: {{total_amount}}đ ({{payment_method}})
- Địa chỉ: {{address}} | SĐT: {{phone}}

Bên em đóng gói và gửi đi trong hôm nay, dự kiến {{eta_days}} ngày Anh/Chị nhận được hàng. Khi giao bưu tá sẽ gọi trước, Anh/Chị để ý điện thoại giúp em nhé ạ!
```

## Template 2: Xử lý khiếu nại hàng lỗi / giao chậm & Mẫu ZNS

### Phản hồi khiếu nại hàng lỗi hoặc thiếu hàng
```text
Dạ em rất xin lỗi Anh/Chị {{customer_name}} vì trải nghiệm chưa trọn vẹn với đơn hàng {{order_code}} ạ.

Bên em xin nhận hoàn toàn trách nhiệm về sơ suất này. Để xử lý nhanh nhất cho Anh/Chị, bên em có 2 phương án:
1. Gửi bù/đổi mới sản phẩm ngay trong hôm nay (bên em chịu 100% phí ship 2 chiều).
2. Hoàn tiền {{refund_amount}}đ qua chuyển khoản trong 24h nếu Anh/Chị không muốn chờ thêm.

Anh/Chị thuận tiện phương án nào nhắn lại giúp em để em làm lệnh xử lý ngay nhé ạ!
```

### Mẫu ZNS thông báo trạng thái đơn hàng (Zalo Notification Service)
- **Tên template**: `xac_nhan_don_hang_v1`
- **Loại ZNS**: Giao dịch (Transaction)
```text
Cảm ơn {{customer_name}} đã đặt hàng tại {{brand_name}}.
Mã đơn hàng: {{order_code}}
Giá trị: {{total_amount}} VNĐ
Trạng thái: {{order_status}}
Dự kiến giao: {{expected_date}}
Mọi hỗ trợ vui lòng liên hệ Hotline {{hotline}} hoặc nhắn trực tiếp tại Zalo OA này.
```

## Template 3: Follow-up sau 24h khi khách đã xem nhưng chưa trả lời
```text
Dạ em chào Anh/Chị {{customer_name}}, hôm qua mình có nhắn hỏi về {{product_name}} nhưng chắc Anh/Chị đang bận nên chưa kịp phản hồi.
Hiện kho bên em còn đúng {{stock_left}} suất ưu đãi {{promo_detail}} trong hôm nay. Nếu Anh/Chị cần thêm ảnh thật hoặc tư vấn kỹ hơn, cứ nhắn em hỗ trợ ngay nhé ạ!
```

## Ví dụ minh họa hoàn chỉnh (Worked Example)

**Ngữ cảnh đầu vào:**
- Kênh: Zalo OA của shop thời trang nữ.
- Khách nhắn: *"Váy lụa mã VL02 giá sao shop? Có màu kem size M không? Mình ở Hà Nội ship mấy ngày?"*
- Dữ liệu shop: Giá 590.000đ, freeship từ 500k, màu kem size M còn 2 chiếc, ship nội thành Hà Nội 1-2 ngày.

**Đầu ra chuẩn:**
- **Tag đề xuất**: `#quan-tam-VL02` `#size-M` `#ha-noi`
- **Tin nhắn gửi khách**:
```text
Dạ em chào Chị ạ, cảm ơn Chị đã quan tâm mẫu Váy lụa VL02 bên em!

Hiện mẫu VL02 đang có giá 590.000đ và màu Kem size M bên em vẫn còn sẵn 2 chiếc ạ. Đơn từ 500k nên Chị được miễn phí vận chuyển hoàn toàn luôn ạ.

Chị ở Hà Nội thì bên em gửi hỏa tốc trong ngày hoặc giao tiêu chuẩn 1-2 ngày là Chị nhận được. Em giữ trước size M màu Kem cho Chị nha, Chị cho em xin địa chỉ và SĐT để lên đơn nhé ạ!
```
- **Follow-up sau 24h (nếu chưa trả lời)**:
```text
Dạ em chào Chị, mẫu Váy lụa VL02 màu Kem size M hôm qua Chị hỏi hiện chỉ còn 1 chiếc cuối cùng trong đợt này thôi ạ. Chị có muốn em giữ đơn giao Hà Nội hôm nay để kịp diện cuối tuần không ạ?
```
