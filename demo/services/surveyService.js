// ========================================
// Survey Service
// AI Ethics & Experience Survey
// ========================================

const SurveyService = {
    /**
     * Get survey questions
     * @returns {Promise<Array>} List of survey questions
     * 
     * @example
     * const questions = await SurveyService.getQuestions();
     * // questions: [{ id: 1, text: '...', category: 'explainability' }, ...]
     */
    async getQuestions() {
        if (Config.DEBUG) console.log('[SurveyService] Getting survey questions');

        return await Database.getSurveyQuestions();
    },

    /**
     * Submit survey responses
     * @param {Object} responses - Survey response data
     * @returns {Promise<Object>} Submission confirmation
     * 
     * @example
     * await SurveyService.submit({
     *     candidateId: 'CAND-001',
     *     analysisId: 'ANALYSIS-001',
     *     ratings: { 1: 5, 2: 4, 3: 5, ... },
     *     comments: { 1: 'Great explanation!', ... },
     *     additionalComments: 'Overall good experience'
     * });
     */
    async submit(responses) {
        if (Config.DEBUG) console.log('[SurveyService] Submitting survey:', responses);

        // Validate responses
        this._validateResponses(responses);

        // Add metadata
        const enrichedResponses = {
            ...responses,
            submittedAt: new Date().toISOString(),
            userAgent: navigator.userAgent,
            language: navigator.language
        };

        return await Database.submitSurvey(enrichedResponses);
    },

    /**
     * Validate survey responses before submission
     * @param {Object} responses - Survey responses
     * @throws {Error} If validation fails
     */
    _validateResponses(responses) {
        if (!responses.ratings || Object.keys(responses.ratings).length === 0) {
            throw new Error('Vui lòng đánh giá ít nhất một tiêu chí.');
        }

        // Check rating values are valid (1-5)
        for (const [questionId, rating] of Object.entries(responses.ratings)) {
            if (rating < 1 || rating > 5) {
                throw new Error(`Invalid rating for question ${questionId}`);
            }
        }
    },

    /**
     * Calculate average rating from responses
     * @param {Object} ratings - Rating values by question ID
     * @returns {number} Average rating (1-5)
     */
    calculateAverageRating(ratings) {
        const values = Object.values(ratings);
        if (values.length === 0) return 0;

        const sum = values.reduce((acc, val) => acc + val, 0);
        return Math.round((sum / values.length) * 10) / 10; // Round to 1 decimal
    },

    /**
     * Get category-based ratings summary
     * @param {Object} ratings - Rating values by question ID
     * @param {Array} questions - Survey questions with categories
     * @returns {Object} Ratings grouped by category
     */
    getCategoryRatings(ratings, questions) {
        const categories = {};

        questions.forEach(q => {
            if (ratings[q.id]) {
                if (!categories[q.category]) {
                    categories[q.category] = [];
                }
                categories[q.category].push(ratings[q.id]);
            }
        });

        // Calculate average for each category
        const averages = {};
        for (const [category, values] of Object.entries(categories)) {
            averages[category] = values.reduce((a, b) => a + b, 0) / values.length;
        }

        return averages;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SurveyService;
}
