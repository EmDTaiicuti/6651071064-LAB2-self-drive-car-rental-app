# Gara Gia Định — Website Cho Thuê Xe Tự Lái

Dự án front-end cho thuê xe tự lái tại TP.HCM, xây dựng bằng React 18, TypeScript (`strict: true`), Vite, Tailwind CSS, React Router v6, `dnd-kit` và Vitest.

- **Repository:** `6651071064-lab2-cho-thue-xe`
- **Chủ đề:** Cho thuê xe (`D = 6`)
- **Tính năng chính (`F = 4`):** Kéo-thả sắp xếp (`dnd-kit`), CRUD cục bộ (`localStorage`), Toast thông báo
- **Màu chủ đạo (`C = 1`):** Emerald (`#059669`)

---

## Tài khoản & mật khẩu demo

Hệ thống đăng nhập và phân quyền sử dụng **dữ liệu giả lập lưu trên `localStorage`** (không cần backend/database):

| Vai trò | Email | Mật khẩu | Quyền hạn |
| :--- | :--- | :--- | :--- |
| **Chủ gara** (Quản lý) | `chugara@garagiadinh.vn` | `123456` | Đăng xe mới, chỉnh sửa, xóa xe, kéo-thả sắp xếp thứ tự hiển thị, xác nhận trả xe |
| **Khách thuê** | `khachthue@gmail.com` | `123456` | Xem danh sách, tìm kiếm/lọc xe, xem chi tiết thông số, đặt giữ xe và hủy giữ xe của mình |

> Khi mở form **Đăng nhập** trên giao diện, có sẵn nút **Vào ngay** cho từng vai trò để kiểm thử nhanh.

---

## Cài đặt & chạy dự án

```bash
npm install
npm run dev
```

## Kiểm tra chất lượng

```bash
npx tsc --noEmit
npx eslint .
npm run test
npm run build
```
