# FRAME — Korean Actress Archive

Website lưu trữ nữ diễn viên Hàn Quốc và các vai diễn. Dự án dùng Next.js, có thể đưa lên GitHub và deploy bằng Vercel.

## Chạy trên máy

1. Cài Node.js bản LTS (khuyến nghị Node 20 trở lên).
2. Mở Terminal tại thư mục dự án.
3. Chạy:

```bash
npm install
npm run dev
```

4. Mở http://localhost:3000

## Cách thêm diễn viên

1. Thêm ảnh chân dung vào `public/actresses/`, ví dụ `public/actresses/han-sohee.jpg`.
2. Mở `data/actresses.js` và thêm một object vào mảng `actresses`:

```js
{
  slug: "han-sohee",
  name: "Han So-hee",
  koreanName: "한소희",
  image: "/actresses/han-sohee.jpg",
  description: "Diễn viên",
  roles: []
}
```

`slug` phải là duy nhất, viết thường, không dấu và dùng dấu gạch ngang. Trang diễn viên sẽ tự có địa chỉ `/actress/han-sohee`.

## Cách thêm vai diễn

Thêm object vào mảng `roles` của diễn viên tương ứng:

```js
{
  title: "Tên phim",
  koreanTitle: "Tên tiếng Hàn",
  character: "Tên nhân vật",
  year: "2025",
  type: "Drama",
  poster: "/posters/han-sohee/my-drama.jpg",
  note: "Ghi chú ngắn (không bắt buộc)."
}
```

Đặt poster bạn tự thiết kế tại đúng đường dẫn, ví dụ `public/posters/han-sohee/my-drama.jpg`. Nên dùng poster dọc, tỷ lệ gần 2:4 hoặc 2:5. Nếu chưa có ảnh, website sẽ hiển thị nền poster mẫu có tên phim.

`type` dùng để phân loại, ví dụ `Drama`, `Movie`, `Special`. Bộ lọc trên trang diễn viên sẽ tự tạo theo các loại có trong dữ liệu.

## Đưa lên GitHub và Vercel

1. Tạo repository mới trên GitHub.
2. Đưa toàn bộ nội dung thư mục dự án lên repository.
3. Đăng nhập Vercel bằng GitHub, chọn **Add New → Project**.
4. Import repository vừa tạo, giữ cấu hình mặc định của Next.js và nhấn **Deploy**.
5. Mỗi lần cập nhật dữ liệu hoặc thêm ảnh, commit/push lên GitHub; Vercel sẽ tự build lại website.

## Lưu ý

- Ảnh diễn viên và poster nên tối ưu dung lượng trước khi commit (WebP/JPG là lựa chọn tốt).
- Các diễn viên và vai diễn hiện có là dữ liệu mẫu để bạn xem bố cục; hãy thay hoặc chỉnh trong `data/actresses.js`.
- Dự án hiện dùng cách quản lý dữ liệu bằng code, chưa có trang quản trị hay cơ sở dữ liệu.
