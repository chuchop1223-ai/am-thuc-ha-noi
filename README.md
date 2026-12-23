# Hương vị người Hà Nội cũ — 27 Món Ngon Phố Cổ

**Trang web công khai (chính):** https://huongvinguoihanoicu.vercel.app/  
**Trang dự phòng (GitHub Pages):** https://chuchop1223-ai.github.io/am-thuc-ha-noi/  
**Quản trị trang web:** Gia đình 12A04

Trang web giới thiệu **27 món ăn đặc trưng của Hà Nội** theo phong cách Phố cổ hoài niệm, hỗ trợ song ngữ Việt – Anh, tìm kiếm/lọc theo nhóm món và khung giờ, xem chi tiết món ăn kèm **cách chế biến truyền thống lồng ghép nguồn gốc** và địa chỉ quán gợi ý, **Sổ tay cảm nhận**, và lập lịch trình **Food Tour** cá nhân.

## Chạy trên máy cá nhân

```powershell
# Nếu máy dùng proxy/chứng chỉ HTTPS riêng của Windows
$env:NODE_OPTIONS = "--use-system-ca"

npm install
npm run dev
```

## Build bản xuất bản

```powershell
npm run build
```

Thư mục đầu ra nằm ở `dist/` (bao gồm `robots.txt`, `sitemap.xml` và `og-hanoi.jpg` sao chép từ `public/`).

## Xuất bản & SEO

- Đẩy code lên nhánh `main` để GitHub Actions (`.github/workflows/deploy.yml`) tự động build và deploy lên GitHub Pages *(đảm bảo **Settings → Pages → Source** chọn **GitHub Actions**)*.
- Khai báo với Google tại [Google Search Console](https://search.google.com/search-console) bằng tiền tố URL `https://huongvinguoihanoicu.vercel.app/` và gửi sitemap `sitemap.xml`.
