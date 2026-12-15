# Mỗi Ngày – ứng dụng luyện thi TOEIC

Web app (PWA, cài được lên điện thoại) gồm:
- 600 từ vựng, 50 chủ đề
- Ôn tập ngắt quãng
- Luyện Nghe, Nói (shadowing), Đọc, Viết, có AI chấm bài Nói/Viết

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `public/` | Toàn bộ giao diện (HTML/CSS/JS tĩnh, không cần build) |
| `public/config.js` | Cấu hình công khai: Supabase URL, anon key, bật/tắt chấm AI |
| `api/grade.js` | Hàm serverless chấm bài bằng Claude (khóa API chỉ nằm ở máy chủ) |
| `supabase/schema.sql` | Bảng dữ liệu, phân quyền (RLS), giới hạn lượt chấm mỗi ngày |
| `artifact/` | Bản cũ chạy trong claude.ai (để tham khảo) |

## Phát hành trên GitHub Pages (miễn phí)

Trang web nằm ở `https://<tên-github>.github.io/<tên-repo>/`. GitHub Pages chỉ chạy file tĩnh, nên phần chấm AI được đặt ở Supabase Edge Function.

1. Tạo repo mới trên github.com (Public), sau đó push code lên nhánh `main`.
2. Vào **Settings → Pages → Build and deployment → Source** và chọn **GitHub Actions**. Workflow `.github/workflows/pages.yml` sẽ tự đăng thư mục `public/` mỗi lần push.
3. Chỉ cần bước này nếu muốn có đăng nhập và đồng bộ:
   - Làm phần **Supabase** ở mục 1 bên dưới, với Site URL là `https://<tên-github>.github.io/<tên-repo>/`.
   - Điền `supabaseUrl` và `supabaseAnonKey` vào `public/config.js`.
4. Chỉ cần bước này nếu muốn có chấm AI. Cài Supabase CLI rồi chạy:
   ```bash
   supabase login
   supabase link --project-ref <mã-project>
   supabase secrets set ANTHROPIC_API_KEY=... ALLOWED_ORIGIN=https://<tên-github>.github.io
   supabase functions deploy grade
   ```
   Sau đó đặt `gradeUrl: 'https://<mã-project>.supabase.co/functions/v1/grade'` trong `public/config.js`.
5. Không cấu hình gì cả thì app vẫn chạy đủ phần học từ, ôn tập, nghe, nói và đọc, với tiến độ lưu trên máy. Chỉ nút "Chấm điểm" bị ẩn.

## Phát hành trên Vercel (cách khác)

### 1. Supabase: tài khoản và lưu tiến độ
1. Tạo project tại https://supabase.com (gói Free là đủ để bắt đầu).
2. Mở **SQL Editor**, dán toàn bộ `supabase/schema.sql`, rồi bấm **Run**.
3. Vào **Authentication → Sign In / Providers** và bật **Email** (dùng magic link).
4. Vào **Authentication → URL Configuration**:
   - **Site URL**: tên miền của bạn, ví dụ `https://moingay.vercel.app`.
   - **Redirect URLs**: thêm tên miền đó và `http://localhost:3000`.
5. Vào **Project Settings → API**, sao chép `Project URL`, `anon public` key và `service_role` key.
6. Điền `Project URL` và `anon` key vào `public/config.js`. Tuyệt đối không đặt `service_role` key trong thư mục `public/`.
7. Khuyến nghị: cài SMTP riêng (Resend, Postmark…) ở **Authentication → Emails**, vì email mặc định của Supabase bị giới hạn vài thư mỗi giờ.

### 2. Khóa Claude API (chấm bài)
1. Tạo khóa tại https://console.anthropic.com, mục **API Keys**.
2. Đặt **giới hạn chi tiêu hằng tháng** ở **Settings → Limits**.

### 3. Vercel: hosting
1. Đưa thư mục này lên GitHub. Không commit file `.env`; `.gitignore` đã chặn sẵn.
2. Trên https://vercel.com, chọn **Add New → Project**, rồi import repo (Framework: Other).
3. Vào **Settings → Environment Variables** và thêm:
   - `ANTHROPIC_API_KEY`
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `GRADE_DAILY_LIMIT` (tùy chọn, mặc định 20)
4. Đặt `gradeUrl: '/api/grade'` trong `public/config.js`, rồi bấm **Deploy**. Sau đó gắn tên miền riêng nếu có, và cập nhật lại URL ở bước 1.4.

### Chạy thử trên máy
```bash
npm i -g vercel
npm install
cp .env.example .env.local   # điền giá trị
vercel dev                   # mở http://localhost:3000
```
Nếu chỉ cần xem giao diện mà không chấm AI, chạy: `cd public && python3 -m http.server`.

## Ghi chú
- Mô hình chấm bài là `claude-opus-5-5`. Có bật dự phòng phía máy chủ (`fallbacks: "default"`): nếu mô hình từ chối, hệ thống tự chuyển sang mô hình khác. Có thể đổi mô hình bằng biến `GRADE_MODEL`.
- Mỗi lần phát hành bản mới, đổi `VERSION` trong `public/sw.js` để người dùng nhận bản cập nhật.
- Nhận giọng nói chạy tốt nhất trên Chrome, Edge và Safari bản mới. Firefox chưa hỗ trợ; khi đó ứng dụng chuyển sang chế độ tự đánh giá.
- Pháp lý:
  - TOEIC là nhãn hiệu của ETS, nên không dùng chữ "TOEIC" trong tên hay logo sản phẩm.
  - Danh sách từ theo sách *600 Essential Words for the TOEIC* (Barron's). Phiên âm, nghĩa và câu ví dụ là nội dung tự biên soạn. Trước khi kinh doanh, nên hỏi ý kiến luật sư.
  - Điền thông tin vào `public/privacy.html` trước khi phát hành.
