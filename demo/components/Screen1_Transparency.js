// ========================================
// Screen 1: AI Transparency Component
// Shows how AI is used in recruitment
// ========================================

const Screen1Component = {
    /**
     * Initialize Screen 1
     */
    async init() {
        if (Config.DEBUG) console.log('[Screen1] Initializing...');

        // Load AI transparency data
        const transparencyData = await Database.getAITransparency();

        // Render workflow steps
        this.renderWorkflow(transparencyData.workflowSteps);

        // Render comparison cards
        this.renderCapabilities(transparencyData.capabilities);
        this.renderLimitations(transparencyData.limitations);

        // Setup consent checkbox
        this.setupConsent();
    },

    /**
     * Render workflow diagram
     * @param {Array} steps - Workflow steps
     */
    renderWorkflow(steps) {
        const container = document.querySelector('#screen1 .workflow-steps');
        if (!container) return;

        container.innerHTML = '';

        steps.forEach((step, index) => {
            // Add step
            const stepEl = document.createElement('div');
            stepEl.className = `workflow-step ${step.highlighted ? 'highlighted' : ''}`;
            stepEl.innerHTML = `
                <span class="step-icon">${step.icon}</span>
                <span>${Helpers.escapeHtml(step.name)}</span>
            `;
            container.appendChild(stepEl);

            // Add arrow (except after last step)
            if (index < steps.length - 1) {
                const arrow = document.createElement('span');
                arrow.className = 'workflow-arrow';
                arrow.textContent = '→';
                container.appendChild(arrow);
            }
        });
    },

    /**
     * Render AI capabilities card
     * @param {Array} capabilities - List of AI capabilities
     */
    renderCapabilities(capabilities) {
        const list = document.querySelector('#screen1 .can-do .comparison-list');
        if (!list) return;

        list.innerHTML = capabilities.map(cap => `
            <li>
                <span class="list-icon">✓</span>
                <span>${Helpers.escapeHtml(cap)}</span>
            </li>
        `).join('');
    },

    /**
     * Render AI limitations card
     * @param {Array} limitations - List of AI limitations
     */
    renderLimitations(limitations) {
        const list = document.querySelector('#screen1 .cannot-do .comparison-list');
        if (!list) return;

        list.innerHTML = limitations.map(lim => `
            <li>
                <span class="list-icon">✗</span>
                <span>${Helpers.escapeHtml(lim)}</span>
            </li>
        `).join('');
    },

    /**
     * Setup consent checkbox functionality
     */
    setupConsent() {
        const checkbox = document.getElementById('consentCheckbox');
        const continueBtn = document.getElementById('continueBtn1');

        if (checkbox && continueBtn) {
            checkbox.addEventListener('change', () => {
                continueBtn.disabled = !checkbox.checked;

                if (checkbox.checked) {
                    AppState.consentGiven = true;
                    AppState.consentTime = new Date().toISOString();
                }
            });
        }
    },

    /**
     * Check if user can proceed
     * @returns {boolean} Can proceed to next screen
     */
    canProceed() {
        const checkbox = document.getElementById('consentCheckbox');
        return checkbox && checkbox.checked;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Screen1Component;
}
