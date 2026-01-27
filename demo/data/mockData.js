// ========================================
// MOCK DATA - FOR DEMO/UI TESTING ONLY
// ========================================

// Survey Questions (Fixed UI)
const SurveyQuestions = [
    { id: 1, text: 'Khả năng giải thích của AI', category: 'explainability' },
    { id: 2, text: 'Mức độ minh bạch của quy trình', category: 'transparency' },
    { id: 3, text: 'Cảm nhận về quyền riêng tư dữ liệu', category: 'privacy' },
    { id: 4, text: 'Mức độ công bằng của phân tích', category: 'fairness' },
    { id: 5, text: 'Vai trò kiểm soát của con người', category: 'human_oversight' },
    { id: 6, text: 'Trải nghiệm quy trình tổng thể', category: 'overall_experience' },
    { id: 7, text: 'Mức độ hài lòng chung', category: 'satisfaction' }
];

// Processing steps (Fixed UI)
const ProcessingSteps = [
    { id: 1, text: 'Phân tích CV', status: 'completed' },
    { id: 2, text: 'Đối chiếu yêu cầu công việc', status: 'completed' },
    { id: 3, text: 'Tạo báo cáo phân tích', status: 'completed' },
    { id: 4, text: 'Gửi đến bộ phận nhân sự', status: 'active' }
];

// Demo CV Extracted Data (Screen 2)
const MockCVData = {
    basicInfo: {
        name: "Nguyễn Văn A",
        email: "nguyen.a@example.com",
        phone: "0901234567"
    },
    education: [
        {
            institution: "Đại học Bách Khoa TP.HCM",
            degree: "Cử nhân",
            field: "Khoa học Máy tính",
            graduationYear: "2022"
        }
    ],
    experience: [
        {
            title: "Frontend Developer",
            company: "Tech Solutions",
            duration: "2022-2024",
            description: "Phát triển giao diện web ReactJS, tối ưu hóa hiệu năng."
        }
    ],
    skills: [
        { name: "JavaScript", confidence: 95 },
        { name: "React", confidence: 90 },
        { name: "HTML/CSS", confidence: 85 },
        { name: "Node.js", confidence: 70 }
    ]
};

// Demo Analysis Result (Screen 4)
const MockAnalysisResult = {
    matchScore: 85,
    status: 'matched', // matched, partially_matched, rejected
    reviewedByHR: true,
    strengths: [
        { title: "Kinh nghiệm phù hợp với vị trí Frontend Dev" },
        { title: "Kỹ năng JavaScript/React vững" },
        { title: "Tốt nghiệp đúng chuyên ngành" }
    ],
    developmentAreas: [
        { title: "Cần bổ sung kỹ năng Cloud (AWS/Azure)" },
        { title: "Tiếng Anh giao tiếp cần cải thiện" }
    ],
    explanation: "Ứng viên đáp ứng 85% yêu cầu công việc. Điểm mạnh nằm ở kinh nghiệm thực tế và kỹ năng chuyên môn cốt lõi. Tuy nhiên, cần cải thiện thêm về tiếng Anh và kiến thức Cloud để phù hợp hoàn toàn với định hướng dài hạn của công ty."
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SurveyQuestions,
        ProcessingSteps,
        MockCVData,
        MockAnalysisResult
    };
}
