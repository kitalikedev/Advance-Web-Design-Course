# Tuần 3 (Week 03)

Thư mục lưu trữ các bài tập thực hành JavaScript mảng đối tượng (Array of Objects) của Tuần 3.

## Danh sách bài tập

| Bài | Thư mục | Nội dung |
| --- | --- | --- |
| Bài 1 | [`bai-01/`](./bai-01/) | Apple & Samsung Store — hiển thị danh sách **iPhone** & **Samsung** từ 2 mảng đối tượng (`iphone`, `samsung`) bằng `onload="listProducts()"`, Bootstrap 4, nút **Đặt mua** (`order()`) và thanh tìm kiếm |

## Cách chạy

Mở trực tiếp `index.html` trong thư mục bài tập, hoặc chạy local server từ thư mục gốc `Homework/`:

```bash
python3 -m http.server 8000
```

Sau đó truy cập:
- `http://localhost:8000/week-03/bai-01/`

## Ghi chú

- 2 mảng đối tượng: `iphone` và `samsung`, render vào `id="iphone"` và `id="samsung"`.
- Hình sản phẩm hotlink trực tiếp từ `cdsassets.apple.com` (iPhone) và `cdn.tgdd.vn` (Samsung).
