# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CĐ-CNTT18A18
- Mã lớp: CNTT K18
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Dữ liệu đầu vào:
Nội dung văn bản do người dùng nhập vào ô nhập liệu.
Các thao tác của người dùng: nhấn nút Lưu và nút Xóa.
Kết quả giao diện cần hiển thị:
Ban đầu hiển thị thông báo “Chưa lưu nội dung”.
Khi nhấn Lưu, hiển thị nội dung đã nhập sau khi loại bỏ khoảng trắng ở đầu và cuối.
Nếu nội dung rỗng hoặc chỉ chứa khoảng trắng thì giữ nguyên kết quả cũ.
Khi nhấn Xóa, xóa nội dung trong ô nhập và đưa kết quả về “Chưa lưu nội dung”.

### 1.2. Các state và vai trò

Cần quản lý ít nhất hai state:
inputText: Lưu nội dung người dùng đang nhập trong ô nhập liệu.
savedText: Lưu nội dung đã được xác nhận bằng nút Lưu và hiển thị ở vùng kết quả.

### 1.3. Luồng nhập / Lưu / Xóa

Khi nhập: Cập nhật state inputText theo nội dung người dùng nhập.
Khi nhấn Lưu:
Lấy nội dung từ inputText.
Loại bỏ khoảng trắng ở đầu và cuối bằng hàm trim().
Kiểm tra nội dung sau khi xử lý.
Nếu nội dung không rỗng thì cập nhật savedText bằng nội dung đó.
Nếu nội dung rỗng thì không thay đổi savedText.
Khi nhấn Xóa:
Đặt inputText về chuỗi rỗng.
Đặt savedText về “Chưa lưu nội dung”.

### 1.4. Đầu vào không hợp lệ và cách xử lý

Tình huống không hợp lệ: Người dùng nhập toàn dấu cách, ví dụ "     ", hoặc để trống ô nhập rồi nhấn Lưu.
Cách xử lý:
Sử dụng hàm trim() để loại bỏ khoảng trắng ở đầu và cuối.
Kiểm tra nếu nội dung sau khi loại bỏ khoảng trắng là chuỗi rỗng thì không lưu.
Giữ nguyên nội dung đã lưu trước đó và không ghi đè kết quả cũ.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@lamminhkhang/phan0204

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

increase() gọi hàm ngay khi component được render.
Điều này làm count tăng liên tục khi render, có thể gây lỗi render lặp vô hạn.
Nguyên nhân là onPress cần nhận một hàm xử lý sự kiện, không phải kết quả gọi hàm.

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả Chưa lưu nội dung.

**Hành động:**

Xin chào, nhấn nút Lưu.

**Kết quả mong đợi:**

Hiển thị Nội dung đã lưu: Xin chào.

**Kết quả quan sát:**

Hiển thị đúng nội dung đã lưu.

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả Chưa lưu nội dung.

**Hành động:**

Không nhập nội dung, nhấn nút Lưu.

**Kết quả mong đợi:**

Kết quả vẫn là Chưa lưu nội dung.

**Kết quả quan sát:**

Không ghi đè kết quả.

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả Chưa lưu nội dung.

**Hành động:**

Nhập vài dấu cách, nhấn nút Lưu.

**Kết quả mong đợi:**

Không lưu nội dung, kết quả vẫn là Chưa lưu nội dung.

**Kết quả quan sát:**

Không ghi đè kết quả.

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập có Xin chào, kết quả Nội dung đã lưu: Xin chào.

**Hành động:**

Nhấn nút Xóa.

**Kết quả mong đợi:**

Ô nhập trống và kết quả trở về Chưa lưu nội dung.

**Kết quả quan sát:**

Xóa ô nhập và đưa kết quả về ban đầu.

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/Khang-CD-CNTT18A/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
