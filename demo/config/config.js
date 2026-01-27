// ========================================
// Configuration - AI Recruitment Demo
// ========================================

const Config = {
    // ========================================
    // MODE SETTINGS
    // ========================================
    // Set to false to use real API endpoints
    USE_MOCK_DATA: true,

    // Enable debug logging
    DEBUG: true,

    // ========================================
    // API ENDPOINTS
    // Replace these with your actual API URLs
    // ========================================
    API: {
        BASE_URL: 'http://localhost:5000/api',

        // CV Analysis Endpoints
        CV: {
            UPLOAD: '/cv/upload',           // POST - Upload CV file
            EXTRACT: '/cv/{id}/extract',    // GET - Extract info from CV
            ANALYZE: '/cv/{id}/analyze',    // POST - Analyze CV match with job
        },

        // Analysis Endpoints
        ANALYSIS: {
            RESULT: '/analysis/{id}',           // GET - Get analysis result
            EXPLANATION: '/analysis/{id}/explain', // GET - Get AI explanation
        },

        // Job Endpoints
        JOB: {
            LIST: '/jobs',              // GET - List available jobs
            DETAIL: '/jobs/{id}',       // GET - Get job details
        },

        // Survey Endpoints
        SURVEY: {
            SUBMIT: '/survey/submit',   // POST - Submit survey responses
        }
    },

    // ========================================
    // ML MODEL SETTINGS
    // Configure your ML model parameters
    // ========================================
    ML: {
        // Weights for match score calculation
        WEIGHTS: {
            SKILLS: 0.40,       // 40% - Skill matching weight
            EXPERIENCE: 0.35,   // 35% - Experience relevance weight
            EDUCATION: 0.25,    // 25% - Education background weight
        },

        // Minimum confidence threshold for predictions
        CONFIDENCE_THRESHOLD: 0.6,

        // Maximum processing time before timeout (ms)
        TIMEOUT: 30000,
    },

    // ========================================
    // UI SETTINGS
    // ========================================
    UI: {
        // Animation durations (ms)
        ANIMATION: {
            FADE: 300,
            SLIDE: 400,
            PROCESSING_STEP: 600,
        },

        // Score thresholds for display
        SCORE: {
            HIGH: 80,       // Green - Excellent match
            MEDIUM: 60,     // Yellow - Good match
            LOW: 40,        // Red - Poor match
        }
    },

    // ========================================
    // FEATURE FLAGS
    // Enable/disable features
    // ========================================
    FEATURES: {
        ALLOW_CV_EDIT: true,        // Allow candidates to edit AI-extracted info
        SHOW_EXPLANATION: true,      // Show AI explainability section
        SHOW_DEVELOPMENT_TIPS: true, // Show development suggestions
        ENABLE_SURVEY: true,         // Enable post-process survey
        DEMO_HR_SIMULATION: true,    // Show "Simulate HR Response" button
    }
};

// Helper function to get API URL with parameters
Config.getApiUrl = function (endpoint, params = {}) {
    let url = this.API.BASE_URL + endpoint;

    // Replace path parameters
    Object.keys(params).forEach(key => {
        url = url.replace(`{${key}}`, params[key]);
    });

    return url;
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Config;
}
