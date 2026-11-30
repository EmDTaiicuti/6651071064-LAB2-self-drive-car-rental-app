#  Gara Gia Định - Nền Tảng Cho Thuê Xe Tự Lái (TP.HCM)

Ứng dụng web front-end mô phỏng hệ thống quản lý và đặt thuê xe tự lái theo ngày tại TP. Hồ Chí Minh. Dự án được xây dựng theo kiến trúc Single Page Application (SPA) hiện đại, tối ưu trải nghiệm người dùng trên cả máy tính và thiết bị di động.

---

##  Thông Tin Dự Án

* **Repository:** `6651071064-LAB2-self-drive-car-rental-app`
* **Chủ đề:** Cho thuê xe tự lái (`D = 6`)
* **Tính năng cốt lõi (`F = 4`):** Kéo-thả sắp xếp vị trí (`dnd-kit`), Quản lý CRUD cục bộ (`localStorage`), Hệ thống thông báo phản hồi (`Toast`)
* **Màu chủ đạo (`C = 1`):** Emerald (`#059669`)

---

##  Tính Năng Nổi Bật

### 1. Phân Quyền Người Dùng & Xác Thực Cục Bộ
* **Chủ gara (Quản trị viên):** Toàn quyền thêm xe mới, cập nhật thông tin/giá thuê, xóa xe khỏi danh mục, thay đổi thứ tự ưu tiên hiển thị và xác nhận trả xe.
* **Khách thuê:** Tìm kiếm theo tên/hãng, lọc xe theo phân khúc hoặc trạng thái sẵn sàng, xem chi tiết thông số kỹ thuật, đặt giữ xe và hủy giữ xe đang đặt.

### 2. Kéo-Thả Sắp Xếp Danh Sách (`@dnd-kit`)
* Hỗ trợ chủ gara kéo-thả trực tiếp các thẻ xe trên giao diện lưới để sắp xếp độ ưu tiên hiển thị.
* Thiết lập ngưỡng kích hoạt chuyển động (`distance: 8px`) giúp thao tác kéo không bị xung đột với sự kiện nhấn nút xem chi tiết hay chỉnh sửa.

### 3. Lưu Trữ Bền Vững & Phản Hồi Thời Gian Thực
* Toàn bộ dữ liệu danh sách xe, trạng thái đặt thuê và phiên đăng nhập được đồng bộ tự động qua `localStorage`.
* Tích hợp hệ thống **Toast Notification** hiển thị thông báo tức thì cho mọi thao tác (đăng nhập, thêm/sửa/xóa xe, đặt giữ xe, sắp xếp).

---

##  Công Nghệ Sử Dụng

| Nhóm công nghệ | Thư viện / Công cụ |
| :--- | :--- |
| **Core & Ngôn ngữ** | React 18, TypeScript (`strict: true`), Vite |
| **Giao diện & Styling** | Tailwind CSS, PostCSS |
| **Điều hướng (Routing)** | React Router DOM v6 |
| **Kéo-thả (Drag & Drop)** | `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities` |
| **Kiểm thử & Chất lượng** | Vitest, React Testing Library, JSDOM, ESLint |
| **Triển khai (Deploy)** | Vercel (cấu hình SPA rewrite qua `vercel.json`) |

---

##  Cấu Trúc Thư Mục

```text
├── design/                 # Tài liệu wireframe thiết kế giao diện (Figma)
├── public/                 # Tài nguyên tĩnh & hình ảnh xe
├── src/                    # Mã nguồn chính của ứng dụng
│   ├── components/         # Các thành phần giao diện tái sử dụng (Card, Modal, Toast...)
│   ├── context/            # Quản lý trạng thái toàn cục (Auth, Car CRUD, Toast)
│   ├── data/               # Dữ liệu khởi tạo mẫu (mock data)
│   ├── pages/              # Các trang chức năng (Trang chủ, Chi tiết xe, Quản lý...)
│   └── main.tsx            # Điểm khởi chạy ứng dụng React
├── eslint.config.js        # Cấu hình kiểm tra quy tắc code
├── index.html              # Template HTML gốc
├── package.json            # Danh sách thư viện và scripts
├── tailwind.config.js      # Cấu hình bảng màu Emerald & font chữ thương hiệu
├── tsconfig.json           # Cấu hình trình biên dịch TypeScript
├── vercel.json             # Cấu hình điều hướng trên Vercel
└── vite.config.ts          # Cấu hình Vite bundler và Vitest
```

---

## Tài Khoản Kiểm Thử (Demo Accounts)

Hệ thống sử dụng dữ liệu giả lập lưu trực tiếp trên trình duyệt (không yêu cầu backend):

| Vai trò | Email đăng nhập | Mật khẩu | Quyền hạn chính |
| :--- | :--- | :--- | :--- |
| **Chủ gara** | `chugara@garagiadinh.vn` | `123456` | Thêm, sửa, xóa, kéo-thả sắp xếp xe, xác nhận trả xe |
| **Khách thuê** | `khachthue@gmail.com` | `123456` | Tìm kiếm, lọc xe, xem chi tiết, đặt giữ và hủy giữ xe |

>  *Mẹo:* Trên giao diện **Đăng nhập**, bạn có thể nhấn nút **Vào ngay** tương ứng với từng vai trò để điền tự động thông tin kiểm thử.

---

##  Hướng Dẫn Cài Đặt & Chạy Dự Án

### 1. Cài đặt thư viện
```bash
npm install
```

### 2. Chạy môi trường phát triển (Development)
```bash
npm run dev
```
Truy cập địa chỉ hiển thị trên terminal (mặc định: `http://localhost:5173`).

### 3. Kiểm tra chất lượng mã nguồn & Build
```bash
# Kiểm tra kiểu dữ liệu TypeScript
npx tsc --noEmit

# Kiểm tra quy chuẩn ESLint
npx eslint .

# Chạy bộ kiểm thử tự động (Unit/Component Tests)
npm run test

# Đóng gói bản production
npm run build
```
