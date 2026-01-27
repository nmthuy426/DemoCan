// ========================================
// Mock Data - AI Recruitment Demo
// Replace with real data from your ML system
// ========================================

const MockData = {
    // ========================================
    // CANDIDATE DATA
    // Sample candidate information
    // ========================================
    candidate: {
        id: 'CAND-001',
        name: 'Nguyễn Văn Minh',
        email: 'nguyenvanminh@email.com',
        phone: '0912 345 678',
        cvFile: 'nguyen_van_minh_cv.pdf',
        uploadedAt: '2024-01-15T10:30:00Z'
    },

    // ========================================
    // CV EXTRACTED DATA
    // Data extracted by AI from CV
    // This is what your ML model should return
    // ========================================
    cvExtracted: {
        // Basic Information
        basicInfo: {
            name: 'Nguyễn Văn Minh',
            email: 'nguyenvanminh@email.com',
            phone: '0912 345 678',
            location: 'TP. Hồ Chí Minh',
            linkedin: 'linkedin.com/in/nguyenvanminh'
        },

        // Core Skills (extracted by NLP/ML)
        skills: [
            { name: 'React', confidence: 0.95, yearsOfExperience: 2 },
            { name: 'TypeScript', confidence: 0.92, yearsOfExperience: 2 },
            { name: 'Node.js', confidence: 0.88, yearsOfExperience: 1.5 },
            { name: 'Python', confidence: 0.75, yearsOfExperience: 1 },
            { name: 'SQL', confidence: 0.80, yearsOfExperience: 2 },
            { name: 'Git', confidence: 0.90, yearsOfExperience: 2 }
        ],

        // Work Experience
        experience: [
            {
                title: 'Frontend Developer',
                company: 'ABC Tech',
                startDate: '2022-06',
                endDate: 'present',
                duration: '2 năm',
                description: 'Phát triển ứng dụng web với React, TypeScript',
                skills: ['React', 'TypeScript', 'Redux', 'REST API']
            }
        ],

        // Education
        education: [
            {
                degree: 'Cử nhân',
                field: 'Công nghệ Thông tin',
                institution: 'Đại học Bách Khoa TP.HCM',
                graduationYear: 2022,
                gpa: 3.2
            }
        ],

        // Total experience in years
        totalExperience: 2,

        // Extraction metadata
        extractedAt: '2024-01-15T10:31:00Z',
        confidence: 0.89
    },

    // ========================================
    // JOB DESCRIPTION DATA
    // The job being applied for
    // ========================================
    job: {
        id: 'JOB-001',
        title: 'Senior Frontend Developer',
        department: 'Engineering',
        requiredSkills: [
            { name: 'React', weight: 0.3, required: true },
            { name: 'TypeScript', weight: 0.25, required: true },
            { name: 'Node.js', weight: 0.15, required: false },
            { name: 'AWS', weight: 0.15, required: false },
            { name: 'CI/CD', weight: 0.15, required: false }
        ],
        requiredExperience: 2,
        requiredEducation: 'Cử nhân CNTT hoặc tương đương',
        description: 'Phát triển và duy trì ứng dụng web frontend...'
    },

    // ========================================
    // ANALYSIS RESULT
    // ML model output for CV-Job matching
    // This is the core output from your ML system
    // ========================================
    analysisResult: {
        id: 'ANALYSIS-001',
        candidateId: 'CAND-001',
        jobId: 'JOB-001',

        // Overall match score (0-100)
        matchScore: 85,

        // Detailed scores
        scores: {
            skills: 90,         // How well skills match
            experience: 82,     // Experience relevance
            education: 80       // Education background
        },

        // Match status: 'matched', 'partially_matched', 'not_matched'
        status: 'matched',

        // HR decision: 'approved', 'rejected', 'pending'
        hrDecision: 'approved',

        // Strengths identified by AI
        strengths: [
            {
                category: 'skills',
                title: 'Kinh nghiệm React và TypeScript phù hợp với yêu cầu',
                confidence: 0.95
            },
            {
                category: 'education',
                title: 'Nền tảng kỹ thuật vững chắc từ ĐH Bách Khoa',
                confidence: 0.88
            },
            {
                category: 'experience',
                title: 'Kỹ năng làm việc nhóm được thể hiện qua dự án',
                confidence: 0.82
            }
        ],

        // Areas for development (non-judgmental)
        developmentAreas: [
            {
                category: 'skills',
                title: 'Có thể bổ sung thêm kinh nghiệm với cloud services',
                suggestion: 'Khuyến khích học AWS hoặc GCP'
            },
            {
                category: 'skills',
                title: 'Khuyến khích tìm hiểu thêm về CI/CD pipeline',
                suggestion: 'Jenkins, GitHub Actions, GitLab CI'
            },
            {
                category: 'certification',
                title: 'Chứng chỉ AWS/Azure sẽ là điểm cộng',
                suggestion: 'AWS Certified Developer Associate'
            }
        ],

        // AI Explainability - How the decision was made
        explanation: {
            summary: 'AI đã so sánh kỹ năng React, TypeScript, và Node.js của bạn với yêu cầu vị trí Frontend Developer. Với 2 năm kinh nghiệm thực tế và nền tảng học vấn phù hợp, hồ sơ của bạn đáp ứng 85% tiêu chí tuyển dụng.',
            methodology: 'Điểm số này được tính toán dựa trên: độ khớp kỹ năng (40%), kinh nghiệm liên quan (35%), và học vấn (25%).',
            factors: [
                { factor: 'Skill Match', value: 90, weight: 0.4, contribution: 36 },
                { factor: 'Experience', value: 82, weight: 0.35, contribution: 28.7 },
                { factor: 'Education', value: 80, weight: 0.25, contribution: 20 }
            ]
        },

        // Metadata
        analyzedAt: '2024-01-15T10:32:00Z',
        reviewedByHR: true,
        hrReviewedAt: '2024-01-16T14:00:00Z'
    },

    // ========================================
    // SURVEY QUESTIONS
    // AI Ethics & Experience Survey
    // ========================================
    surveyQuestions: [
        {
            id: 1,
            text: 'Khả năng giải thích của AI',
            category: 'explainability'
        },
        {
            id: 2,
            text: 'Mức độ minh bạch của quy trình',
            category: 'transparency'
        },
        {
            id: 3,
            text: 'Cảm nhận về quyền riêng tư dữ liệu',
            category: 'privacy'
        },
        {
            id: 4,
            text: 'Mức độ công bằng của phân tích',
            category: 'fairness'
        },
        {
            id: 5,
            text: 'Vai trò kiểm soát của con người',
            category: 'human_oversight'
        },
        {
            id: 6,
            text: 'Trải nghiệm quy trình tổng thể',
            category: 'overall_experience'
        },
        {
            id: 7,
            text: 'Mức độ hài lòng chung',
            category: 'satisfaction'
        }
    ],

    // ========================================
    // AI TRANSPARENCY INFO
    // What AI can and cannot do
    // ========================================
    aiTransparency: {
        capabilities: [
            'Trích xuất kỹ năng từ CV của bạn',
            'Đối chiếu với yêu cầu công việc',
            'Phân tích dữ liệu CV một cách khách quan'
        ],
        limitations: [
            'Không đánh giá dựa trên giới tính hoặc tuổi tác',
            'Không truy cập dữ liệu cá nhân ngoài CV',
            'Không đưa ra quyết định tuyển dụng cuối cùng'
        ],
        workflowSteps: [
            { id: 1, name: 'Tải CV', icon: '📄' },
            { id: 2, name: 'AI sàng lọc thông minh', icon: '🤖', highlighted: true },
            { id: 3, name: 'HR đánh giá', icon: '👤' },
            { id: 4, name: 'Quyết định cuối cùng', icon: '✅' }
        ]
    },

    // ========================================
    // PROCESSING STEPS
    // Steps shown during CV processing
    // ========================================
    processingSteps: [
        { id: 1, text: 'Phân tích CV', status: 'completed' },
        { id: 2, text: 'Đối chiếu yêu cầu công việc', status: 'completed' },
        { id: 3, text: 'Tạo báo cáo phân tích', status: 'completed' },
        { id: 4, text: 'Gửi đến bộ phận nhân sự', status: 'active' }
    ]
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MockData;
}
