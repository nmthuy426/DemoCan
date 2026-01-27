// ========================================
// Database Abstraction Layer
// Switches between mock data and real API
// ========================================

const Database = {
    // ========================================
    // CANDIDATE OPERATIONS
    // ========================================

    /**
     * Get candidate by ID
     * @param {string} candidateId 
     * @returns {Promise<Object>} Candidate data
     */
    async getCandidate(candidateId) {
        if (Config.USE_MOCK_DATA) {
            return Promise.resolve(MockData.candidate);
        }
        return await ApiService.get(Config.getApiUrl('/candidates/{id}', { id: candidateId }));
    },

    /**
     * Save/update candidate information
     * @param {Object} candidateData 
     * @returns {Promise<Object>} Saved candidate
     */
    async saveCandidate(candidateData) {
        if (Config.USE_MOCK_DATA) {
            console.log('[Mock] Saving candidate:', candidateData);
            return Promise.resolve({ ...MockData.candidate, ...candidateData });
        }
        return await ApiService.post(Config.getApiUrl('/candidates'), candidateData);
    },

    // ========================================
    // CV OPERATIONS
    // ========================================

    /**
     * Upload CV file
     * @param {File} file - CV file to upload
     * @returns {Promise<Object>} Upload result with CV ID
     */
    async uploadCV(file) {
        if (Config.USE_MOCK_DATA) {
            console.log('[Mock] Uploading CV:', file?.name || 'demo_cv.pdf');
            return Promise.resolve({
                cvId: 'CV-' + Date.now(),
                filename: file?.name || 'demo_cv.pdf',
                uploadedAt: new Date().toISOString()
            });
        }

        const formData = new FormData();
        formData.append('cv', file);
        return await ApiService.upload(Config.getApiUrl(Config.API.CV.UPLOAD), formData);
    },

    /**
     * Get extracted CV information
     * @param {string} cvId 
     * @returns {Promise<Object>} Extracted CV data
     */
    async getCVExtracted(cvId) {
        if (Config.USE_MOCK_DATA) {
            // Simulate processing delay
            await this._delay(500);
            return Promise.resolve(MockData.cvExtracted);
        }
        return await ApiService.get(Config.getApiUrl(Config.API.CV.EXTRACT, { id: cvId }));
    },

    /**
     * Update extracted CV information (candidate edits)
     * @param {string} cvId 
     * @param {Object} updates - Fields to update
     * @returns {Promise<Object>} Updated CV data
     */
    async updateCVExtracted(cvId, updates) {
        if (Config.USE_MOCK_DATA) {
            console.log('[Mock] Updating CV extracted data:', updates);
            return Promise.resolve({ ...MockData.cvExtracted, ...updates });
        }
        return await ApiService.patch(Config.getApiUrl(Config.API.CV.EXTRACT, { id: cvId }), updates);
    },

    // ========================================
    // ANALYSIS OPERATIONS
    // ========================================

    /**
     * Request CV analysis against job description
     * @param {string} cvId 
     * @param {string} jobId 
     * @returns {Promise<Object>} Analysis request confirmation
     */
    async requestAnalysis(cvId, jobId) {
        if (Config.USE_MOCK_DATA) {
            console.log('[Mock] Requesting analysis for CV:', cvId, 'Job:', jobId);
            return Promise.resolve({
                analysisId: 'ANALYSIS-' + Date.now(),
                status: 'processing',
                estimatedTime: '2-3 ngày làm việc'
            });
        }
        return await ApiService.post(Config.getApiUrl(Config.API.CV.ANALYZE, { id: cvId }), { jobId });
    },

    /**
     * Get analysis result
     * @param {string} analysisId 
     * @returns {Promise<Object>} Analysis result
     */
    async getAnalysisResult(analysisId) {
        if (Config.USE_MOCK_DATA) {
            await this._delay(300);
            return Promise.resolve(MockData.analysisResult);
        }
        return await ApiService.get(Config.getApiUrl(Config.API.ANALYSIS.RESULT, { id: analysisId }));
    },

    /**
     * Get AI explanation for analysis
     * @param {string} analysisId 
     * @returns {Promise<Object>} Explanation data
     */
    async getExplanation(analysisId) {
        if (Config.USE_MOCK_DATA) {
            return Promise.resolve(MockData.analysisResult.explanation);
        }
        return await ApiService.get(Config.getApiUrl(Config.API.ANALYSIS.EXPLANATION, { id: analysisId }));
    },

    // ========================================
    // JOB OPERATIONS
    // ========================================

    /**
     * Get job details
     * @param {string} jobId 
     * @returns {Promise<Object>} Job details
     */
    async getJob(jobId) {
        if (Config.USE_MOCK_DATA) {
            return Promise.resolve(MockData.job);
        }
        return await ApiService.get(Config.getApiUrl(Config.API.JOB.DETAIL, { id: jobId }));
    },

    /**
     * Get list of available jobs
     * @returns {Promise<Array>} List of jobs
     */
    async getJobs() {
        if (Config.USE_MOCK_DATA) {
            return Promise.resolve([MockData.job]);
        }
        return await ApiService.get(Config.getApiUrl(Config.API.JOB.LIST));
    },

    // ========================================
    // SURVEY OPERATIONS
    // ========================================

    /**
     * Get survey questions
     * @returns {Promise<Array>} Survey questions
     */
    async getSurveyQuestions() {
        if (Config.USE_MOCK_DATA) {
            return Promise.resolve(MockData.surveyQuestions);
        }
        return await ApiService.get(Config.getApiUrl('/survey/questions'));
    },

    /**
     * Submit survey responses
     * @param {Object} responses - Survey responses
     * @returns {Promise<Object>} Submission confirmation
     */
    async submitSurvey(responses) {
        if (Config.USE_MOCK_DATA) {
            console.log('[Mock] Survey submitted:', responses);
            return Promise.resolve({
                success: true,
                message: 'Cảm ơn bạn đã gửi phản hồi!',
                submittedAt: new Date().toISOString()
            });
        }
        return await ApiService.post(Config.getApiUrl(Config.API.SURVEY.SUBMIT), responses);
    },

    // ========================================
    // STATIC DATA
    // ========================================

    /**
     * Get AI transparency information
     * @returns {Promise<Object>} AI capabilities and limitations
     */
    async getAITransparency() {
        return Promise.resolve(MockData.aiTransparency);
    },

    /**
     * Get processing steps
     * @returns {Promise<Array>} Processing steps
     */
    async getProcessingSteps() {
        return Promise.resolve(MockData.processingSteps);
    },

    // ========================================
    // UTILITY METHODS
    // ========================================

    /**
     * Simulate delay for mock data
     * @param {number} ms - Milliseconds to delay
     */
    _delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Database;
}
