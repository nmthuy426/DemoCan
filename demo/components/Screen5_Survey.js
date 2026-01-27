// ========================================
// Screen 5: Survey Component
// AI Ethics & Experience Survey
// ========================================

const Screen5Component = {
    ratings: {},
    comments: {},

    /**
     * Initialize Screen 5
     */
    async init() {
        if (Config.DEBUG) console.log('[Screen5] Initializing...');

        // Render survey items (from fixed UI content)
        this.renderSurveyItems();

        // Setup star rating interactions
        this.setupStarRatings();

        // Setup comment toggles
        this.setupCommentToggles();
    },

    /**
     * Render survey question items
     */
    renderSurveyItems() {
        const container = document.querySelector('#screen5 .survey-container');
        if (!container) return;

        // Keep additional comments and footer
        const additionalComments = container.querySelector('.additional-comments');

        // Remove existing survey items
        container.querySelectorAll('.survey-item').forEach(el => el.remove());

        // Add survey items from fixed UI content
        const itemsHtml = SurveyQuestions.map((q, index) => `
            <div class="survey-item" data-question-id="${q.id}">
                <div class="survey-item-header">
                    <h4>${index + 1}. ${Helpers.escapeHtml(q.text)}</h4>
                    <div class="star-rating" data-question="${q.id}">
                        <span class="star" data-value="1">☆</span>
                        <span class="star" data-value="2">☆</span>
                        <span class="star" data-value="3">☆</span>
                        <span class="star" data-value="4">☆</span>
                        <span class="star" data-value="5">☆</span>
                    </div>
                </div>
                <span class="comment-toggle" data-question="${q.id}">
                    <span>💬</span> Thêm nhận xét
                </span>
                <div class="comment-box" data-question="${q.id}">
                    <input type="text" class="input-field" placeholder="Nhận xét của bạn...">
                </div>
            </div>
        `).join('');

        // Insert before additional comments
        if (additionalComments) {
            additionalComments.insertAdjacentHTML('beforebegin', itemsHtml);
        }
    },

    /**
     * Setup star rating click handlers
     */
    setupStarRatings() {
        const starRatings = document.querySelectorAll('#screen5 .star-rating');

        starRatings.forEach(rating => {
            const questionId = rating.dataset.question;
            const stars = rating.querySelectorAll('.star');

            stars.forEach((star, index) => {
                // Click handler
                star.addEventListener('click', () => {
                    const value = index + 1;
                    this.setRating(questionId, value, stars);
                });

                // Hover effects
                star.addEventListener('mouseenter', () => {
                    this.highlightStars(stars, index);
                });

                star.addEventListener('mouseleave', () => {
                    this.resetStarDisplay(questionId, stars);
                });
            });
        });
    },

    /**
     * Set rating for a question
     * @param {string} questionId - Question ID
     * @param {number} value - Rating value (1-5)
     * @param {NodeList} stars - Star elements
     */
    setRating(questionId, value, stars) {
        this.ratings[questionId] = value;

        stars.forEach((s, i) => {
            if (i < value) {
                s.classList.add('active');
                s.textContent = '★';
            } else {
                s.classList.remove('active');
                s.textContent = '☆';
            }
        });

        if (Config.DEBUG) {
            console.log('[Screen5] Rating set:', questionId, value);
        }
    },

    /**
     * Highlight stars on hover
     * @param {NodeList} stars - Star elements
     * @param {number} index - Hovered star index
     */
    highlightStars(stars, index) {
        stars.forEach((s, i) => {
            if (i <= index) {
                s.style.color = 'var(--sage-green)';
                s.textContent = '★';
            }
        });
    },

    /**
     * Reset star display after hover
     * @param {string} questionId - Question ID
     * @param {NodeList} stars - Star elements
     */
    resetStarDisplay(questionId, stars) {
        const rating = this.ratings[questionId] || 0;

        stars.forEach((s, i) => {
            if (i < rating) {
                s.classList.add('active');
                s.style.color = '';
                s.textContent = '★';
            } else {
                s.classList.remove('active');
                s.style.color = '';
                s.textContent = '☆';
            }
        });
    },

    /**
     * Setup comment toggle handlers
     */
    setupCommentToggles() {
        const toggles = document.querySelectorAll('#screen5 .comment-toggle');

        toggles.forEach(toggle => {
            toggle.addEventListener('click', () => {
                const questionId = toggle.dataset.question;
                const commentBox = document.querySelector(
                    `#screen5 .comment-box[data-question="${questionId}"]`
                );

                if (commentBox) {
                    commentBox.classList.toggle('visible');

                    if (commentBox.classList.contains('visible')) {
                        toggle.innerHTML = '<span>💬</span> Ẩn nhận xét';
                        commentBox.querySelector('input').focus();
                    } else {
                        toggle.innerHTML = '<span>💬</span> Thêm nhận xét';
                    }
                }
            });
        });

        // Track comment changes
        const commentInputs = document.querySelectorAll('#screen5 .comment-box input');
        commentInputs.forEach(input => {
            input.addEventListener('change', () => {
                const questionId = input.closest('.comment-box').dataset.question;
                if (input.value.trim()) {
                    this.comments[questionId] = input.value.trim();
                } else {
                    delete this.comments[questionId];
                }
            });
        });
    },

    /**
     * Get all survey responses
     * @returns {Object} Survey response data
     */
    getResponses() {
        const additionalComments = document.querySelector(
            '#screen5 .additional-comments textarea'
        )?.value || '';

        return {
            ratings: { ...this.ratings },
            comments: { ...this.comments },
            additionalComments,
            submittedAt: new Date().toISOString()
        };
    },

    /**
     * Validate survey before submission
     * @returns {Object} Validation result
     */
    validate() {
        const totalQuestions = SurveyQuestions.length;
        const answeredCount = Object.keys(this.ratings).length;
        const missingQuestions = [];

        // Identify missing questions
        SurveyQuestions.forEach(q => {
            if (!this.ratings[q.id]) {
                missingQuestions.push(q.id);
            }
        });

        if (missingQuestions.length > 0) {
            // Highlight missing questions
            missingQuestions.forEach(id => {
                const item = document.querySelector(`.survey-item[data-question-id="${id}"]`);
                if (item) item.classList.add('error-highlight');
            });

            // Scroll to first missing
            const firstMissing = document.querySelector(`.survey-item[data-question-id="${missingQuestions[0]}"]`);
            if (firstMissing) firstMissing.scrollIntoView({ behavior: 'smooth', block: 'center' });

            return {
                isValid: false,
                errors: [`Vui lòng trả lời đủ ${totalQuestions} câu hỏi khảo sát`]
            };
        }

        return { isValid: true, errors: [] };
    },

    /**
     * Prepare data as a flat row for Google Sheets
     * @returns {Object} Flat object matching sheet columns
     */
    prepareSheetData() {
        const responses = this.getResponses();
        const sheetRow = {
            Timestamp: responses.submittedAt,
            CV_ID: AppState.currentCVId || 'N/A',
            Candidate_Name: AppState.confirmedCVData?.basicInfo?.name || 'Anonymous',
            Overall_Match_Score: AppState.analysisResult?.matchScore || 0,

            // Dynamic Questions (Q1, Q2, etc.)
            ...SurveyQuestions.reduce((acc, q, idx) => {
                acc[`Q${idx + 1}_Rating`] = responses.ratings[q.id] || '';
                acc[`Q${idx + 1}_Comment`] = responses.comments[q.id] || '';
                return acc;
            }, {}),

            Additional_Feedback: responses.additionalComments
        };
        return sheetRow;
    },

    /**
     * Submit survey to backend
     * @returns {Promise<Object>} Submission result
     */
    async submit() {
        // Clear previous errors
        document.querySelectorAll('.survey-item.error-highlight').forEach(el => el.classList.remove('error-highlight'));

        const validation = this.validate();

        if (!validation.isValid) {
            Helpers.showToast(validation.errors[0], 'error');
            return { success: false, errors: validation.errors };
        }

        try {
            // Prepare data for Sheet
            const sheetData = this.prepareSheetData();

            // Submit to Database/API
            const result = await Database.submitSurvey(sheetData);

            // Show success modal
            this.showSuccessModal();

            return { success: true, data: result };
        } catch (error) {
            console.error('[Screen5] Error submitting survey:', error);
            Helpers.showToast('Không thể gửi khảo sát. Vui lòng thử lại.', 'error');
            return { success: false, error };
        }
    },

    /**
     * Show success modal after submission
     */
    showSuccessModal() {
        const modal = document.getElementById('successModal');
        if (modal) {
            modal.classList.add('active');
        }
    },

    /**
     * Reset survey form
     */
    reset() {
        this.ratings = {};
        this.comments = {};

        // Reset star displays
        document.querySelectorAll('#screen5 .star').forEach(star => {
            star.classList.remove('active');
            star.textContent = '☆';
            star.style.color = '';
        });

        // Reset comment boxes
        document.querySelectorAll('#screen5 .comment-box').forEach(box => {
            box.classList.remove('visible');
            box.querySelector('input').value = '';
        });

        document.querySelectorAll('#screen5 .comment-toggle').forEach(toggle => {
            toggle.innerHTML = '<span>💬</span> Thêm nhận xét';
        });

        // Reset additional comments
        const additionalTextarea = document.querySelector('#screen5 .additional-comments textarea');
        if (additionalTextarea) {
            additionalTextarea.value = '';
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Screen5Component;
}
