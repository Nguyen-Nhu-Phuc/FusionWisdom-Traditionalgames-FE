# FusionWisdom frontend

Giao diện Vue 3/Vite của dự án FusionWisdom, phục vụ nhận diện và tìm hiểu 12 trò chơi dân gian Việt Nam. Frontend gửi ảnh tới FusionWisdom Backend qua API `POST /api/predict`.

## Cấu trúc

```text
frontend/
├── public/                 # Tệp tĩnh được phục vụ nguyên dạng
├── src/
│   ├── assets/
│   │   ├── images/          # Ảnh được Vite xử lý khi build
│   │   └── styles/          # SCSS toàn ứng dụng
│   ├── components/          # Thành phần giao diện dùng chung
│   ├── data/                # Nội dung và danh sách trò chơi
│   ├── i18n/                # Bản dịch giao diện
│   ├── router/              # Cấu hình Vue Router
│   ├── stores/              # Trạng thái Pinia
│   ├── views/               # Các trang tương ứng với route
│   ├── App.vue              # Khung ứng dụng
│   └── main.js              # Điểm khởi tạo Vue, Pinia, Router, Vuetify
├── index.html
├── package.json
└── vite.config.js
```

Ảnh dùng qua import hoặc `import.meta.glob` nằm trong `src/assets/images/`. Tệp cần URL tĩnh không qua bundler nằm trong `public/`.

## Chạy

```bash
cp .env.example .env
npm ci
npm run dev
```

`VITE_API_BASE_URL` là địa chỉ backend, mặc định trong file mẫu là `http://127.0.0.1:9999`. Sửa `.env` nếu backend chạy ở địa chỉ khác. Backend phải chạy để sử dụng trang nhận diện. `.env` được Git bỏ qua; chỉ `.env.example` được đưa lên repository. Trang nhận diện chỉ nhận JPG/PNG/WebP tối đa 10 MB và hiển thị kết quả “không xác định” khi API không tìm được luật đủ khớp. Các vùng bao được vẽ trên ảnh gốc; nhấn một nhãn trong danh sách đặc trưng để tô nổi bật các vị trí tương ứng.

```bash
npm run build
npm run preview
```

## Đưa lên GitHub

Sau khi cấu hình tên/email Git và tạo một repository GitHub trống cho frontend, tạo commit đầu tiên rồi push từ **thư mục `frontend/`**:

```bash
git config user.name "Tên của bạn"
git config user.email "email@example.com"
git commit -m "Initial frontend setup"
git remote add origin https://github.com/USERNAME/REPO_FRONTEND.git
git push -u origin main
```
