# ✈️ Economy Class Hostel (經濟艙青年旅館) — Web PMS & Smart Capsule System

Hệ thống quản lý lưu trú trực quan trên nền tảng Web (chạy trực tiếp trên **GitHub Pages**), tích hợp **Sơ đồ máy bay 3 tầng (15 phòng)**, **Quét mã vạch từng kén giường**, **Bàn giao ca 4 phút Drop-box Safe**, và **Kiểm toán mù 12:00 trưa chống thất thoát**.

---

## 🌐 Tính Năng Chính Của Website (`index.html`)

1. **🛫 Sơ Đồ Máy Bay 3 Tầng Thời Gian Thực:**
   - Quản lý đầy đủ 15 phòng across 3 tầng (Tầng 1: `101–104`; Tầng 2: `201 Female 14 giường, 202 Deluxe, 203 Ensuite, 204 Family, 205 White Space`; Tầng 3: `301, 302 Quad, 303 Female 12 giường, 304 Male 14 giường, 305 Mixed 12 giường, 306 Ensuite`).
   - Hỗ trợ **máy quét Barcode / QR** ngay trên thanh công cụ: quét mã giường (ví dụ `P201-B01`, `P304-B08`) để mở ngay bảng Check-in / Check-out / Dọn phòng.
   - Tích hợp **Smart Hook**: Tự động hiển thị mật khẩu Wi-Fi và mã cửa ban đêm ngay sau khi xác nhận Check-in.
2. **📋 Nhật Ký Giao Dịch & Xuất Báo Cáo CSV:**
   - Lưu vết toàn bộ lịch sử nhận/trả phòng, kênh đặt (Booking, Trip.com, Agoda, Airbnb, Walk-in), hình thức thanh toán và thẻ hành lý (`#01–#30`).
3. **💰 Chốt Ca Độc Lập 4 Phút (Drop-Box Safe):**
   - Khóa quỹ tiền lẻ cố định `1.000 TWD`, tính tổng tiền mặt niêm phong thả két 1 chiều.
4. **🚨 Kiểm Toán Mù 12:00 Trưa (Blind Audit):**
   - Đối chiếu danh sách giường thực tế buồng phòng kiểm đếm với sơ đồ thu tiền để bật cảnh báo đỏ nếu có giường ngủ không hóa đơn.
5. **☁️ Tùy Chọn Đồng Bộ Google Sheets:**
   - Website chạy mượt mà ngay lập tức không cần server (dữ liệu lưu tự động trên trình duyệt), đồng thời hỗ trợ dán URL **Google Apps Script Web App** để đẩy dữ liệu về Google Sheets thời gian thực.

---

## 🚀 Hướng Dẫn Đưa Lên GitHub & Bật Website Trong 1 Phút

1. Tạo một Repository mới trên GitHub (ví dụ: `economy-class-hostel-web-pms`).
2. Giải nén tệp `economy-class-hostel-web-pms.zip` và tải toàn bộ các tệp bên trong lên Repository (hoặc dùng lệnh Git):
   ```bash
   git init
   git add .
   git commit -m "Deploy Economy Class Hostel Web PMS"
   git branch -M main
   git remote add origin https://github.com/<TAI_KHOAN_CUA_BAN>/economy-class-hostel-web-pms.git
   git push -u origin main
   ```
3. Trên GitHub, vào mục **Settings → Pages**:
   - Tại mục **Build and deployment → Source**, chọn **GitHub Actions** (hoặc chọn **Deploy from a branch** → nhánh `main` → thư mục `/ (root)`).
   - Sau 30 giây, website quản lý khách sạn của bạn sẽ hoạt động trực tuyến tại địa chỉ:
     `https://<TAI_KHOAN_CUA_BAN>.github.io/economy-class-hostel-web-pms/`
