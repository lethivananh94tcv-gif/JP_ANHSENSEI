# ⛩️ ANH SENSEI — Nền Tảng Tự Học Tiếng Nhật (JLPT N5 – N3)

[![Java](https://img.shields.io/badge/Java-21-ED8B00?style=flat-square&logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.4.2-6DB33F?style=flat-square&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![Next.js](https://img.shields.io/badge/Next.js-15.5-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://supabase.com/)

> Nền tảng web tự học tiếng Nhật **JLPT N5 – N3** được xây dựng theo kiến trúc **Modular Monolith (Spring Boot)** kết hợp **Next.js App Router (TypeScript)**, tích hợp Flashcard 3D Spaced Repetition (SM-2), luyện ngữ pháp tương tác (Game Ema, Cloze, Phản xạ hội thoại), luyện Kanji & 625 động từ, hệ thống chấm thi JLPT và Admin Portal quản trị nội dung + Strict Excel Import.

---

## 🔗 Trải Nghiệm Nhanh (Demo & API)

| Thành phần | Đường dẫn | Ghi chú |
| :--- | :--- | :--- |
| **Frontend (Production)** | _[Thêm link Vercel của bạn tại đây]_ | Giao diện Learner & Admin Portal |
| **Backend API / Swagger** | https://anhsensei-backend.onrender.com/api/v1/swagger-ui.html | Spring Boot REST API (Render) |
| **Local Development** | `http://localhost:3000` (FE) • `http://localhost:8080/api/v1` (BE) | Xem hướng dẫn chạy bên dưới |

*(Gợi ý: Thêm ảnh chụp màn hình hoặc GIF demo cho các màn hình **Lesson Vocabulary**, **Game Ema**, **Flashcard 3D**, và **Admin Quiz Editor** vào thư mục `docs/screenshots/` để nhúng tại đây.)*

---

## ✨ Tính Năng Chính

### 🎓 Dành cho Học viên (Learner Portal)
- **Lộ trình học chuẩn Minna no Nihongo & JLPT (N5 – N3, 65 bài học):**
  - **Từ vựng:** Hiển thị Kanji + Furigana tự động, âm Hán Việt, câu ví dụ thực tế theo bài, phát âm Neural TTS (`/api/tts`) và luyện phát âm Shadowing.
  - **Flashcard 3D & Ôn tập thông minh (SM-2):** Thuật toán lặp lại ngắt quãng tính toán lịch ôn tập (`ease_factor`, `interval`, `next_review_at`) và chế độ ôn tập tùy chọn nhiều bài học.
  - **Luyện tập đa chế độ:** Luyện gõ Hiragana/Romaji (`TypingStudyMode`), Game ghép cặp 3D, và Quiz 30 câu tự động chấm điểm.
  - **Ngữ pháp tương tác:** Cloze Transform (chia thể động từ/tính từ), Phản xạ hội thoại, **Game xếp câu Ema**, Flashcard ngữ pháp & bảng công thức.
  - **Hán tự & Động từ:** 214 bộ thủ, luyện đọc câu chứa Kanji, tra cứu & bảng chia **625 động từ** N5–N3.
  - **Thi thử JLPT:** Đếm ngược thời gian, lưu tiến trình làm bài và chấm điểm theo chuẩn 3 phần (Từ vựng, Ngữ pháp, Nghe hiểu).
- **Theo dõi tiến độ:** Streak học tập theo ngày, thống kê bài hoàn thành, hoạt động tích lũy và lịch sử làm bài.

### 🛠️ Dành cho Quản trị viên (Admin Portal)
- **Quản trị Chương trình & Xuất bản (`/admin/curriculum`):** CRUD Level / Lesson với vòng đời `DRAFT` → `PUBLISHED` → `ARCHIVED`, kiểm tra ràng buộc nghiệp vụ trước khi xuất bản (`BR-CONT-02`).
- **Quản trị Nội dung Chuyên sâu (`/admin/vocabularies`, `/admin/grammar`, `/admin/kanji`):** Quản lý trực tiếp từ vựng (có Optimistic Locking `@Version`), mẫu ngữ pháp + ví dụ, chữ Kanji gắn bài học trên cả 3 cấp độ N5, N4, N3.
- **Kho Đề Quiz & Sinh đề tự động (`/admin/quizzes`):** Tự động sinh 30/120 câu hỏi theo chuyên mục (`VOCAB`, `KANJI`, `GRAMMAR`, `FULL`), chỉnh sửa câu hỏi dạng bảng đóng/mở chi tiết, duyệt `DRAFT` → `ACTIVE`, Publish/Unpublish.
- **Strict Excel Import (`/admin/import`):** Quy trình 3 bước `Upload → Validate (báo lỗi chi tiết từng dòng) → Commit`.
- **Quản trị Đề thi JLPT (`/admin/jlpt-tests`):** Quản lý đa phiên bản (`v1`, `v2`...) và vòng đời 5 trạng thái (`DRAFT` → `AI_GENERATED` → `ADMIN_REVIEW` → `APPROVED` → `PUBLISHED`).
- **Học viên & Giám sát (`/admin/users`, `/admin/quiz-attempts`, `/admin/audit-logs`):** Thống kê DAU/MAU/YAU, khóa/mở khóa tài khoản, theo dõi kết quả quiz và nhật ký Audit Log.

---

## 🏗️ Kiến Trúc & Điểm Nhấn Kỹ Thuật

```mermaid
graph TD
    Client["Next.js 15 App Router (TypeScript)"] -->|REST API + JWT Bearer| Security["Spring Security + JWT Filter"]
    Security --> Controllers["Modular Monolith Controllers (/api/v1)"]

    subgraph Backend ["Spring Boot 3.4 (Java 21) — 10 Modules"]
        Controllers --> Identity["identity (Auth, Users)"]
        Controllers --> Curriculum["curriculum (Levels, Lessons, Vocab, Grammar, Kanji, Quiz)"]
        Controllers --> Learning["learning (Progress, Streak, JLPT Exams)"]
        Controllers --> Flashcard["flashcard (SM-2 Spaced Repetition)"]
        Controllers --> Importing["importing (Excel Validation & Commit)"]
        Controllers --> Operations["operations (Audit Logs)"]
    end

    Backend -->|Spring Data JPA + Flyway| DB[("PostgreSQL (Supabase)")]
```

### Điểm nhấn kỹ thuật (Engineering Highlights)
1. **Bảo mật & Auto-Refresh Token không Race Condition:**
   - Access Token có thời hạn 15 phút kết hợp Refresh Token 7 ngày.
   - Frontend trang bị `authFetch()` và `refreshAccessToken()` dùng **in-flight Promise Lock** trong [client.ts](file:///c:/Users/Lenovo%20LEGION%205/OneDrive/Documents/JP_ANHSENSEI/frontend/src/lib/api/client.ts) — khi nhiều API gọi song song gặp `401`, hệ thống chỉ gọi `/auth/refresh` đúng 1 lần rồi tự động replay lại toàn bộ request.
2. **Toàn vẹn dữ liệu & Quản lý Schema bài bản:**
   - **85 Flyway migrations** (`V1` → `V85`) quản lý schema, index hiệu năng, RLS và seed dữ liệu chuẩn hóa N5–N3 một cách idempotent.
   - Áp dụng **Optimistic Locking (`@Version`)** khi cập nhật Level/Lesson/Vocabulary và **Soft Delete (`deleted_at`)** + **Audit Logs** cho các thao tác quản trị.
3. **Kiến trúc Modular Monolith rõ ràng:**
   - Toàn bộ nghiệp vụ, phân quyền (`@PreAuthorize("hasRole('ADMIN')")`), validate dữ liệu và kết nối DB được đóng gói tại Spring Boot; Frontend Next.js hoàn toàn tách biệt qua REST API.

---

## 🧰 Tech Stack & Cấu Trúc Thư Mục

| Tầng | Công nghệ |
| :--- | :--- |
| **Frontend** | Next.js 15.5, React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons |
| **Backend** | Java 21, Spring Boot 3.4.2, Spring Security (JWT), Spring Data JPA, Flyway, Apache POI |
| **Database** | PostgreSQL (Supabase) |
| **Testing & CI** | JUnit 5, Mockito, Spring Boot Test, TypeScript `tsc`, GitHub Actions |
| **Infra** | Docker, Docker Compose, Nginx Reverse Proxy |

```text
JP_ANHSENSEI/
├── backend/                  # Spring Boot Modular Monolith (Java 21)
│   ├── src/main/java/com/anhsensei/
│   │   ├── identity/         # Auth, JWT, User & Admin User Management
│   │   ├── curriculum/       # Levels, Lessons, Vocab, Grammar, Kanji, QuestionBank, Excel Import
│   │   ├── learning/         # Progress, Streak, JLPT Exams, Quiz Attempts
│   │   ├── flashcard/        # SM-2 Spaced Repetition
│   │   ├── operations/       # Audit Logs
│   │   └── common/           # SecurityConfig, GlobalExceptionHandler, ApiResponse
│   └── src/main/resources/db/migration/  # V1 -> V85 Flyway SQL migrations
├── frontend/                 # Next.js 15 App Router (TypeScript)
│   └── src/
│       ├── app/(learner)/    # Giao diện học viên
│       ├── app/admin/        # Admin Portal
│       ├── components/       # UI Components (Flashcard 3D, Ema Game, Furigana, ...)
│       └── lib/api/client.ts # apiClient & authFetch (Auto-refresh token)
├── nginx/                    # Cấu hình Nginx reverse proxy
├── docker-compose.yml        # Chạy full-stack bằng Docker
└── .github/workflows/        # CI pipeline
```

---

## 🚀 Hướng Dẫn Chạy Local (Quick Start)

### Yêu cầu môi trường
- **Java 21** (JDK 21)
- **Node.js 20+** & `npm`
- **PostgreSQL** (local hoặc Supabase)

### 1. Cấu hình biến môi trường
Sao chép file mẫu `.env.example` thành `.env` và điền thông tin kết nối PostgreSQL / JWT Secret của bạn:
```bash
cp .env.example .env
```

### 2. Khởi chạy Backend (Spring Boot)
Trên Windows PowerShell:
```powershell
.\backend\mvnw.cmd -f backend\pom.xml spring-boot:run
```
Backend sẽ tự động chạy Flyway migrations và lắng nghe tại `http://localhost:8080/api/v1`.

### 3. Khởi chạy Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
Truy cập ứng dụng tại `http://localhost:3000` (Admin Portal tại `http://localhost:3000/admin`).

### Hoặc chạy bằng Docker Compose
```bash
docker compose up --build
```

---

## 🧪 Kiểm Thử (Testing)

```powershell
# Chạy toàn bộ Unit & Integration Tests của Backend
.\backend\mvnw.cmd -f backend\pom.xml test

# Kiểm tra TypeScript & Build Frontend
cd frontend
npx tsc --noEmit
npm run build
```

---

## 📄 Tài Liệu Bổ Sung
- Đặc tả yêu cầu hệ thống: `SRS_ANH_SENSEI.docx`
- Tham khảo schema tổng hợp: `ANH_SENSEI_database.sql`
