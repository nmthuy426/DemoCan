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
        const hasRatings = Object.keys(this.ratings).length > 0;

        return {
            isValid: hasRatings,
            errors: hasRatings ? [] : ['Vui lòng đánh giá ít nhất một tiêu chí']
        };
    },

    /**
     * Submit survey to backend
     * @returns {Promise<Object>} Submission result
     */
    async submit() {
        const validation = this.validate();

        if (!validation.isValid) {
            Helpers.showToast(validation.errors[0], 'error');
            return { success: false, errors: validation.errors };
        }

        try {
            const responses = this.getResponses();

            // TODO: Connect to backend API
            const result = await Database.submitSurvey(responses);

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
