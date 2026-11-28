# TT Mobile Manager V4

Ứng dụng PWA (HTML/CSS/JS, IndexedDB) quản lý kho, bán hàng, sửa chữa, công nợ, thu chi, mở/chốt ca và **Doanh thu**. Mọi số liệu tính từ giao dịch thật; không có dữ liệu mẫu.

## Triển khai GitHub Pages
1. Giải nén, tải toàn bộ file lên repository (thư mục gốc, nhánh `main`).
2. Settings → Pages → Deploy from a branch → `main` / root. Mở địa chỉ `https://<tên>.github.io/<repo>/`.
3. iPhone: mở bằng Safari → Chia sẻ → Thêm vào MH chính.
Khi cập nhật bản mới, dữ liệu trong máy được giữ nguyên.

## Cấu hình Supabase (tùy chọn, để đồng bộ nhiều máy và phân quyền chủ/nhân viên)
1. Vào supabase.com, tạo tài khoản và **New project** (đặt mật khẩu database, chọn vùng gần Việt Nam như Singapore).
2. Vào **SQL Editor** → New query → dán toàn bộ file `supabase.sql` (phần không có dấu `--` ở đầu dòng) → **Run**.
3. Vào **Project Settings → API**, chép **Project URL** và khóa **anon public**.
4. Vào **Authentication → Users → Add user**, tạo tài khoản email và mật khẩu cho chủ cửa hàng. Chép **UUID** của người dùng.
5. Quay lại SQL Editor, chạy đoạn "BƯỚC 5" (bỏ dấu `--`, thay UUID) để tạo cửa hàng và gán quyền chủ. Nhân viên: tạo người dùng tương tự rồi chạy dòng thêm nhân viên.
6. Trong ứng dụng: Quản lý → Đồng bộ Supabase → nhập URL, khóa anon, email, mật khẩu → Đăng nhập. Làm tương tự trên máy thứ hai.
Không dán khóa `service_role` vào ứng dụng.

## Hạn chế cần biết
- Đồng bộ là định kỳ (sau mỗi giao dịch và mỗi 60 giây), không phải thời gian thực. Tồn kho theo kiểu "bản ghi mới nhất thắng": nên bán hàng trên một máy chính.
- Phân quyền nhân viên: máy chủ chặn đọc sổ ngày và phiếu nhập; giao diện ẩn lợi nhuận, giá vốn và dòng tiền. Số liệu hóa đơn bán nằm chung bảng nên nhân viên rành kỹ thuật vẫn có thể đọc được; muốn chặn tuyệt đối cần thiết kế bảng riêng.
- Excel xuất ra dạng bảng `.xls` (Excel mở được, có thể hiện cảnh báo định dạng); PDF dùng chức năng in của trình duyệt → "Lưu thành PDF".
- PIN chỉ khóa giao diện, không mã hóa dữ liệu.
- Chưa có: bảo hành, kiểm kho, hồ sơ khách/nhà cung cấp, đối chiếu chuyển khoản, in hóa đơn, ảnh sản phẩm.
