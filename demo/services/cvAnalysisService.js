// ========================================
// CV Analysis Service
// Integration with ML-based CV analysis
// ========================================

const CVAnalysisService = {
    /**
     * Upload CV file for analysis
     * @param {File} file - CV file (PDF, DOC, DOCX)
     * @param {Function} onProgress - Progress callback
     * @returns {Promise<Object>} Upload result with CV ID
     * 
     * @example
     * const result = await CVAnalysisService.uploadCV(file);
     * // result: { cvId: 'CV-123', filename: 'resume.pdf', uploadedAt: '...' }
     */
    async uploadCV(file, onProgress = null) {
        if (Config.DEBUG) console.log('[CVAnalysisService] Uploading CV:', file?.name);

        // Validate file
        if (file) {
            const validTypes = ['application/pdf', 'application/msword',
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

            if (!validTypes.includes(file.type)) {
                throw new Error('Invalid file type. Please upload PDF or Word document.');
            }

            const maxSize = 10 * 1024 * 1024; // 10MB
            if (file.size > maxSize) {
                throw new Error('File too large. Maximum size is 10MB.');
            }
        }

        return await Database.uploadCV(file);
    },

    /**
     * Extract information from uploaded CV using ML
     * @param {string} cvId - CV identifier
     * @returns {Promise<Object>} Extracted CV data
     * 
     * @example
     * const extracted = await CVAnalysisService.extractInfo('CV-123');
     * // extracted: { basicInfo: {...}, skills: [...], experience: [...], education: [...] }
     */
    async extractInfo(cvId) {
        if (Config.DEBUG) console.log('[CVAnalysisService] Extracting info from CV:', cvId);

        const extracted = await Database.getCVExtracted(cvId);

        // Transform skills to UI format
        if (extracted.skills) {
            extracted.skillsFormatted = extracted.skills.map(skill => ({
                name: skill.name,
                highlighted: skill.confidence >= 0.9, // Highlight high-confidence skills
                confidence: Math.round(skill.confidence * 100)
            }));
        }

        return extracted;
    },

    /**
     * Update extracted CV information (candidate corrections)
     * @param {string} cvId - CV identifier
     * @param {Object} updates - Fields to update
     * @returns {Promise<Object>} Updated CV data
     * 
     * @example
     * await CVAnalysisService.updateExtractedInfo('CV-123', {
     *     basicInfo: { name: 'Updated Name' }
     * });
     */
    async updateExtractedInfo(cvId, updates) {
        if (Config.DEBUG) console.log('[CVAnalysisService] Updating CV info:', updates);

        if (!Config.FEATURES.ALLOW_CV_EDIT) {
            throw new Error('CV editing is disabled.');
        }

        return await Database.updateCVExtracted(cvId, updates);
    },

    /**
     * Analyze CV match against job description
     * @param {string} cvId - CV identifier
     * @param {string} jobId - Job identifier
     * @returns {Promise<Object>} Analysis request confirmation
     * 
     * @example
     * const analysis = await CVAnalysisService.analyzeMatch('CV-123', 'JOB-001');
     * // analysis: { analysisId: 'ANALYSIS-123', status: 'processing', estimatedTime: '...' }
     */
    async analyzeMatch(cvId, jobId) {
        if (Config.DEBUG) console.log('[CVAnalysisService] Analyzing match:', cvId, 'vs', jobId);

        return await Database.requestAnalysis(cvId, jobId);
    },

    /**
     * Get analysis result
     * @param {string} analysisId - Analysis identifier
     * @returns {Promise<Object>} Complete analysis result
     * 
     * @example
     * const result = await CVAnalysisService.getResult('ANALYSIS-123');
     * // result: { matchScore: 85, status: 'matched', strengths: [...], ... }
     */
    async getResult(analysisId) {
        if (Config.DEBUG) console.log('[CVAnalysisService] Getting result:', analysisId);

        const result = await Database.getAnalysisResult(analysisId);

        // Determine result display type
        result.displayType = this._getDisplayType(result.matchScore, result.status);

        return result;
    },

    /**
     * Get AI explanation for the analysis
     * @param {string} analysisId - Analysis identifier
     * @returns {Promise<Object>} Explanation data
     * 
     * @example
     * const explanation = await CVAnalysisService.getExplanation('ANALYSIS-123');
     * // explanation: { summary: '...', methodology: '...', factors: [...] }
     */
    async getExplanation(analysisId) {
        if (!Config.FEATURES.SHOW_EXPLANATION) {
            return null;
        }

        if (Config.DEBUG) console.log('[CVAnalysisService] Getting explanation:', analysisId);

        return await Database.getExplanation(analysisId);
    },

    /**
     * Get complete analysis with explanation
     * Combines result and explanation in one call
     * @param {string} analysisId - Analysis identifier
     * @returns {Promise<Object>} Complete analysis with explanation
     */
    async getCompleteAnalysis(analysisId) {
        const [result, explanation] = await Promise.all([
            this.getResult(analysisId),
            this.getExplanation(analysisId)
        ]);

        return {
            ...result,
            explanation: explanation
        };
    },

    /**
     * Determine display type based on score and status
     * @param {number} score - Match score (0-100)
     * @param {string} status - Analysis status
     * @returns {string} Display type: 'success', 'partial', 'rejected'
     */
    _getDisplayType(score, status) {
        if (status === 'matched' || score >= Config.UI.SCORE.HIGH) {
            return 'success';
        } else if (status === 'partially_matched' || score >= Config.UI.SCORE.MEDIUM) {
            return 'partial';
        }
        return 'rejected';
    },

    /**
     * Format score for display
     * @param {number} score - Raw score (0-100)
     * @returns {Object} Formatted score with color and label
     */
    formatScore(score) {
        let color, label;

        if (score >= Config.UI.SCORE.HIGH) {
            color = 'var(--mint-teal)';
            label = 'Rất phù hợp';
        } else if (score >= Config.UI.SCORE.MEDIUM) {
            color = 'var(--sage-green)';
            label = 'Phù hợp';
        } else if (score >= Config.UI.SCORE.LOW) {
            color = 'var(--warning-yellow)';
            label = 'Cần xem xét';
        } else {
            color = 'var(--error-red)';
            label = 'Chưa phù hợp';
        }

        return { value: score, color, label };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CVAnalysisService;
}
