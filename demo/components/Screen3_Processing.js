// ========================================
// Screen 3: Processing Component
// Shows CV submission progress
// ========================================

const Screen3Component = {
    steps: [],
    animationTimer: null,

    /**
     * Initialize Screen 3
     */
    async init() {
        if (Config.DEBUG) console.log('[Screen3] Initializing...');

        // Get processing steps
        this.steps = await Database.getProcessingSteps();

        // Render initial state
        this.renderSteps();

        // Start animation
        this.startAnimation();
    },

    /**
     * Render processing steps
     */
    renderSteps() {
        const container = document.querySelector('#screen3 .processing-steps');
        if (!container) return;

        container.innerHTML = this.steps.map((step, index) => `
            <div class="processing-step" id="step${index + 1}" data-status="${step.status}">
                <div class="step-indicator">${this.getStepIcon(step.status)}</div>
                <span class="step-text">${Helpers.escapeHtml(step.text)}</span>
            </div>
        `).join('');
    },

    /**
     * Get icon for step status
     * @param {string} status - Step status
     * @returns {string} Icon
     */
    getStepIcon(status) {
        switch (status) {
            case 'completed': return '✓';
            case 'active': return '→';
            case 'pending': return '○';
            default: return '○';
        }
    },

    /**
     * Start step-by-step animation
     */
    startAnimation() {
        const stepElements = document.querySelectorAll('#screen3 .processing-step');
        const duration = Config.UI.ANIMATION.PROCESSING_STEP;

        // Reset all steps
        stepElements.forEach(el => {
            el.classList.remove('completed', 'active');
            el.querySelector('.step-indicator').textContent = '○';
        });

        // Animate each step
        stepElements.forEach((stepEl, index) => {
            setTimeout(() => {
                // Mark previous steps as completed
                for (let i = 0; i < index; i++) {
                    stepElements[i].classList.remove('active');
                    stepElements[i].classList.add('completed');
                    stepElements[i].querySelector('.step-indicator').textContent = '✓';
                }

                // Mark current step as active
                stepEl.classList.add('active');
                stepEl.querySelector('.step-indicator').textContent = '→';

                // If last step, mark as completed after delay
                if (index === stepElements.length - 1) {
                    this.animationTimer = setTimeout(() => {
                        stepEl.classList.remove('active');
                        stepEl.classList.add('completed');
                        stepEl.querySelector('.step-indicator').textContent = '✓';

                        // Update state
                        AppState.cvSubmitted = true;
                        AppState.submittedAt = new Date().toISOString();
                    }, duration);
                }
            }, index * duration);
        });
    },

    /**
     * Stop animation (cleanup)
     */
    stopAnimation() {
        if (this.animationTimer) {
            clearTimeout(this.animationTimer);
            this.animationTimer = null;
        }
    },

    /**
     * Handle HR simulation button click (demo mode only)
     */
    async simulateHRResponse() {
        if (!Config.FEATURES.DEMO_HR_SIMULATION) return;

        // Show loading state
        const btn = document.querySelector('#screen3 .btn-ghost');
        if (btn) {
            Helpers.setButtonLoading(btn, 'Đang xử lý...');
        }

        // Simulate delay
        await Helpers.delay(1000);

        // Create analysis result
        AppState.analysisId = 'ANALYSIS-' + Date.now();

        // Navigate to results
        App.goToScreen(4);
    },

    /**
     * Cleanup when leaving screen
     */
    cleanup() {
        this.stopAnimation();
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Screen3Component;
}
