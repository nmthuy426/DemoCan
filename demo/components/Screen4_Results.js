// ========================================
// Screen 4: Results Dashboard Component
// Shows analysis results with AI explanation
// ========================================

const Screen4Component = {
    analysisData: null,

    /**
     * Initialize Screen 4
     * @param {string} analysisId - Analysis identifier
     */
    async init(analysisId = null) {
        if (Config.DEBUG) console.log('[Screen4] Initializing...');

        try {
            // Get complete analysis with explanation
            this.analysisData = await CVAnalysisService.getCompleteAnalysis(
                analysisId || AppState.analysisId
            );

            // Render all sections
            this.renderBanner(this.analysisData);
            this.renderGauge(this.analysisData.matchScore);
            this.renderStrengths(this.analysisData.strengths);
            this.renderDevelopmentAreas(this.analysisData.developmentAreas);
            this.renderExplanation(this.analysisData.explanation);
            this.renderHRConfirmation(this.analysisData);
        } catch (error) {
            console.error('[Screen4] Error loading results:', error);
            Helpers.showToast('Không thể tải kết quả phân tích', 'error');
        }
    },

    /**
     * Render result banner (success/rejected)
     * @param {Object} data - Analysis data
     */
    renderBanner(data) {
        const banner = document.querySelector('#screen4 .result-banner');
        if (!banner) return;

        const isSuccess = data.displayType === 'success' || data.status === 'matched';

        banner.className = `result-banner ${isSuccess ? 'success' : 'rejected'}`;
        banner.innerHTML = isSuccess ? `
            <h2>
                <span>🎉</span>
                CHÚC MỪNG – BẠN ĐÃ PHÙ HỢP VỚI VỊ TRÍ
            </h2>
            <p>Hồ sơ của bạn đã được đánh giá và xác nhận bởi bộ phận nhân sự</p>
        ` : `
            <h2>
                <span>📋</span>
                RẤT TIẾC – HỒ SƠ CHƯA PHÙ HỢP Ở THỜI ĐIỂM HIỆN TẠI
            </h2>
            <p>Chúng tôi khuyến khích bạn ứng tuyển lại trong tương lai</p>
        `;
    },

    /**
     * Render circular gauge with score
     * @param {number} score - Match score (0-100)
     */
    renderGauge(score) {
        const gaugeCircle = document.querySelector('#screen4 .gauge-circle');
        const gaugeValue = document.querySelector('#screen4 .gauge-value');

        if (gaugeCircle) {
            gaugeCircle.style.setProperty('--percentage', score);
        }

        if (gaugeValue) {
            // Animate counter
            this.animateCounter(gaugeValue, 0, score, 1500);
        }
    },

    /**
     * Animate number counter
     * @param {HTMLElement} element - Element to update
     * @param {number} start - Start value
     * @param {number} end - End value
     * @param {number} duration - Animation duration (ms)
     */
    animateCounter(element, start, end, duration) {
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (end - start) * easeOut);

            element.textContent = current + '%';

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };

        requestAnimationFrame(update);
    },

    /**
     * Render strengths list
     * @param {Array} strengths - List of strengths
     */
    renderStrengths(strengths) {
        if (!Config.FEATURES.SHOW_DEVELOPMENT_TIPS) return;

        const list = document.querySelector('#screen4 .strengths .feedback-list');
        if (!list || !strengths) return;

        list.innerHTML = strengths.map(s => `
            <li>
                <span class="list-icon" style="color: var(--mint-teal);">✓</span>
                <span>${Helpers.escapeHtml(s.title)}</span>
            </li>
        `).join('');
    },

    /**
     * Render development areas
     * @param {Array} areas - Development suggestions
     */
    renderDevelopmentAreas(areas) {
        if (!Config.FEATURES.SHOW_DEVELOPMENT_TIPS) return;

        const list = document.querySelector('#screen4 .development .feedback-list');
        if (!list || !areas) return;

        list.innerHTML = areas.map(a => `
            <li>
                <span class="list-icon" style="color: var(--sage-green);">→</span>
                <span>${Helpers.escapeHtml(a.title)}</span>
            </li>
        `).join('');
    },

    /**
     * Render AI explanation section
     * @param {Object} explanation - Explanation data
     */
    renderExplanation(explanation) {
        if (!Config.FEATURES.SHOW_EXPLANATION || !explanation) return;

        const section = document.querySelector('#screen4 .explainability-section');
        if (!section) return;

        const summaryP = section.querySelector('p:first-of-type');
        const methodP = section.querySelector('p:last-of-type');

        if (summaryP && explanation.summary) {
            summaryP.innerHTML = explanation.summary;
        }

        if (methodP && explanation.methodology) {
            methodP.innerHTML = explanation.methodology;
        }
    },

    /**
     * Render HR confirmation status
     * @param {Object} data - Analysis data
     */
    renderHRConfirmation(data) {
        const confirmation = document.querySelector('#screen4 .hr-confirmation');
        if (!confirmation) return;

        if (data.reviewedByHR) {
            confirmation.innerHTML = `
                <span>✓</span>
                <span>Kết quả này đã được bộ phận nhân sự xem xét và xác nhận</span>
            `;
            confirmation.style.display = 'flex';
        } else {
            confirmation.innerHTML = `
                <span>⏳</span>
                <span>Đang chờ bộ phận nhân sự xem xét</span>
            `;
            confirmation.style.background = 'var(--sage-green-light)';
            confirmation.style.color = 'var(--sage-green)';
        }
    },

    /**
     * Get analysis summary for survey
     * @returns {Object} Analysis summary
     */
    getAnalysisSummary() {
        return {
            analysisId: this.analysisData?.id,
            matchScore: this.analysisData?.matchScore,
            status: this.analysisData?.status,
            viewedAt: new Date().toISOString()
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Screen4Component;
}
