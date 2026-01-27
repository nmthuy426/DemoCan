# AI Recruitment Demo - Hướng dẫn tích hợp

## 🗂️ Cấu trúc dự án

```
demo/
├── index.html              # Entry point
├── styles.css              # Global styles (Glassmorphism)
├── app.js                  # Main controller + Global state
│
├── config/
│   └── config.js           # API URLs, feature flags, ML settings
│
├── data/
│   ├── mockData.js         # Mock data (replace with real data)
│   └── database.js         # Data abstraction layer
│
├── services/
│   ├── apiService.js       # HTTP client
│   ├── cvAnalysisService.js# ML CV analysis integration
│   └── surveyService.js    # Survey submission
│
├── components/
│   ├── Screen1_Transparency.js
│   ├── Screen2_CVPreview.js
│   ├── Screen3_Processing.js
│   ├── Screen4_Results.js
│   └── Screen5_Survey.js
│
└── utils/
    └── helpers.js          # Utility functions
```

---

## 🔌 Tích hợp ML Backend

### Bước 1: Cấu hình API

Mở `config/config.js` và thay đổi:

```javascript
// Chuyển sang chế độ production
USE_MOCK_DATA: false,

// Cập nhật URL API backend
API: {
    BASE_URL: 'http://your-ml-server.com/api',
    // ...
}
```

### Bước 2: API Endpoints cần thiết

| Method | Endpoint | Mô tả | Request | Response |
|--------|----------|-------|---------|----------|
| POST | `/cv/upload` | Upload CV | `FormData (file)` | `{cvId, filename}` |
| GET | `/cv/{id}/extract` | Trích xuất thông tin | - | `CVExtracted` object |
| POST | `/cv/{id}/analyze` | Phân tích CV | `{jobId}` | `{analysisId, status}` |
| GET | `/analysis/{id}` | Lấy kết quả | - | `AnalysisResult` object |
| GET | `/analysis/{id}/explain` | Giải thích AI | - | `Explanation` object |
| POST | `/survey/submit` | Gửi khảo sát | `SurveyData` | `{success}` |

---

## 📊 Cấu trúc dữ liệu ML

### CVExtracted (Output từ ML khi trích xuất CV)

```javascript
{
    basicInfo: {
        name: "Nguyễn Văn A",
        email: "email@example.com",
        phone: "0912345678"
    },
    skills: [
        { name: "React", confidence: 0.95, yearsOfExperience: 2 },
        { name: "Python", confidence: 0.88, yearsOfExperience: 1 }
    ],
    experience: [
        {
            title: "Frontend Developer",
            company: "ABC Tech",
            duration: "2 năm",
            skills: ["React", "TypeScript"]
        }
    ],
    education: [
        {
            degree: "Cử nhân",
            field: "CNTT",
            institution: "ĐH Bách Khoa",
            graduationYear: 2022
        }
    ],
    confidence: 0.89  // Overall extraction confidence
}
```

### AnalysisResult (Output từ ML khi phân tích)

```javascript
{
    matchScore: 85,           // 0-100
    status: "matched",        // matched | partially_matched | not_matched
    
    scores: {
        skills: 90,
        experience: 82,
        education: 80
    },
    
    strengths: [
        { category: "skills", title: "...", confidence: 0.95 }
    ],
    
    developmentAreas: [
        { category: "skills", title: "...", suggestion: "..." }
    ],
    
    explanation: {
        summary: "Giải thích tổng quan...",
        methodology: "Cách tính điểm...",
        factors: [
            { factor: "Skill Match", value: 90, weight: 0.4, contribution: 36 }
        ]
    },
    
    reviewedByHR: true,
    hrDecision: "approved"    // approved | rejected | pending
}
```

---

## 🎯 Tích hợp nhanh

### 1. Upload CV

```javascript
// Trong code của bạn
const file = document.getElementById('cvInput').files[0];
const result = await CVAnalysisService.uploadCV(file);
// result.cvId -> Sử dụng cho các bước tiếp theo
```

### 2. Trích xuất thông tin

```javascript
const extracted = await CVAnalysisService.extractInfo(cvId);
// extracted.skills, extracted.experience, etc.
```

### 3. Phân tích và lấy kết quả

```javascript
const analysis = await CVAnalysisService.analyzeMatch(cvId, jobId);
const result = await CVAnalysisService.getResult(analysis.analysisId);
// result.matchScore, result.strengths, result.explanation
```

---

## 🔧 Tùy chỉnh

### Bật/tắt tính năng

Trong `config/config.js`:

```javascript
FEATURES: {
    ALLOW_CV_EDIT: true,        // Cho phép sửa thông tin AI trích xuất
    SHOW_EXPLANATION: true,      // Hiển thị giải thích AI
    SHOW_DEVELOPMENT_TIPS: true, // Hiển thị gợi ý phát triển
    DEMO_HR_SIMULATION: false,   // Tắt nút demo trong production
}
```

### Thay đổi trọng số ML

```javascript
ML: {
    WEIGHTS: {
        SKILLS: 0.40,       // 40% - Kỹ năng
        EXPERIENCE: 0.35,   // 35% - Kinh nghiệm
        EDUCATION: 0.25,    // 25% - Học vấn
    }
}
```

---

## 🧪 Test với Mock Data

1. Giữ `USE_MOCK_DATA: true` trong config
2. Chỉnh sửa `data/mockData.js` để test các scenario khác nhau
3. Mở `http://localhost:8080` để xem demo

---

## 📝 Debug

Mở Console của browser và kiểm tra:

```javascript
// Xem trạng thái ứng dụng
console.log(AppState);

// Bật debug logging
Config.DEBUG = true;
```
