// Cấu hình công khai của ứng dụng (file này được gửi xuống trình duyệt, ai cũng xem được).
// Supabase "anon key" được thiết kế để công khai; dữ liệu được bảo vệ bằng Row Level Security
// (xem supabase/schema.sql). KHÔNG đặt service_role key hay khóa Claude API ở đây.
window.MOINGAY_CONFIG = {
  supabaseUrl: '',        // ví dụ: https://abcdefgh.supabase.co  (để trống = chỉ lưu trên máy, không có đăng nhập)
  supabaseAnonKey: '',    // Supabase → Project Settings → API Keys → anon public
  // Địa chỉ chấm bài AI. Để trống = ẩn nút "Chấm điểm".
  //   GitHub Pages: 'https://abcdefgh.supabase.co/functions/v1/grade'  (Supabase Edge Function)
  //   Vercel:       '/api/grade'
  gradeUrl: '',
  aiGrading: true,
  requireLoginForAI: true // phải đăng nhập mới được chấm bài
};
