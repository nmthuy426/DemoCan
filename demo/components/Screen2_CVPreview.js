// ========================================
// Screen 2: CV Preview & Edit Component
// Split view with original CV and AI extraction
// ========================================

const Screen2Component = {
    extractedData: null,

    /**
     * Initialize Screen 2
     * @param {string} cvId - CV identifier (optional, uses demo data if not provided)
     */
    async init(cvId = null) {
        if (Config.DEBUG) console.log('[Screen2] Initializing...');

        try {
            // Get extracted CV data
            this.extractedData = await CVAnalysisService.extractInfo(cvId);

            // Render the extracted data
            this.renderExtractedData(this.extractedData);

            // Setup edit functionality
            if (Config.FEATURES.ALLOW_CV_EDIT) {
                this.setupEditButtons();
            }
        } catch (error) {
            console.error('[Screen2] Error loading CV data:', error);
            Helpers.showToast('Không thể tải dữ liệu CV', 'error');
        }
    },

    /**
     * Render extracted CV data in editable fields
     * @param {Object} data - Extracted CV data
     */
    renderExtractedData(data) {
        // Basic Info
        this.setFieldValue('input[data-field="name"]', data.basicInfo?.name);
        this.setFieldValue('input[data-field="email"]', data.basicInfo?.email);
        this.setFieldValue('input[data-field="phone"]', data.basicInfo?.phone);

        // Skills
        this.renderSkills(data.skillsFormatted || data.skills);

        // Experience
        if (data.experience && data.experience.length > 0) {
            const exp = data.experience[0];
            const expText = `${exp.duration} ${exp.title} tại ${exp.company}`;
            this.setFieldValue('input[data-field="experience"]', expText);
        }

        // Education
        if (data.education && data.education.length > 0) {
            const edu = data.education[0];
            const eduText = `${edu.degree} ${edu.field} - ${edu.institution} (${edu.graduationYear})`;
            this.setFieldValue('input[data-field="education"]', eduText);
        }
    },

    /**
     * Set field value safely
     * @param {string} selector - Field selector
     * @param {string} value - Value to set
     */
    setFieldValue(selector, value) {
        const field = document.querySelector(`#screen2 ${selector}`);
        if (field && value) {
            field.value = value;
        }
    },

    /**
     * Render skills as tags
     * @param {Array} skills - Skills with confidence
     */
    renderSkills(skills) {
        const container = document.querySelector('#screen2 .skills-container');
        if (!container || !skills) return;

        container.innerHTML = skills.map(skill => {
            const isHighConfidence = skill.highlighted || skill.confidence >= 90;
            return `
                <span class="tag ${isHighConfidence ? 'tag-mint' : ''}" 
                      title="Độ tin cậy: ${skill.confidence || 100}%">
                    ${Helpers.escapeHtml(skill.name)}
                </span>
            `;
        }).join('');
    },

    /**
     * Setup edit button functionality
     */
    setupEditButtons() {
        const editBtns = document.querySelectorAll('#screen2 .edit-btn');

        editBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const field = btn.previousElementSibling;
                if (field && field.tagName === 'INPUT') {
                    field.focus();
                    field.select();
                }
            });
        });

        // Track changes
        const inputs = document.querySelectorAll('#screen2 .editable-field input');
        inputs.forEach(input => {
            input.addEventListener('change', () => {
                AppState.cvModified = true;
                this.trackFieldChange(input);
            });
        });
    },

    /**
     * Track field changes for saving
     * @param {HTMLInputElement} input - Changed input element
     */
    trackFieldChange(input) {
        const fieldName = input.dataset.field;
        if (fieldName) {
            if (!AppState.cvChanges) {
                AppState.cvChanges = {};
            }
            AppState.cvChanges[fieldName] = input.value;

            if (Config.DEBUG) {
                console.log('[Screen2] Field changed:', fieldName, input.value);
            }
        }
    },

    /**
     * Get all field values for submission
     * @returns {Object} Current field values
     */
    getFormData() {
        return {
            basicInfo: {
                name: document.querySelector('#screen2 input[data-field="name"]')?.value,
                email: document.querySelector('#screen2 input[data-field="email"]')?.value,
                phone: document.querySelector('#screen2 input[data-field="phone"]')?.value
            },
            experience: document.querySelector('#screen2 input[data-field="experience"]')?.value,
            education: document.querySelector('#screen2 input[data-field="education"]')?.value,
            confirmedAt: new Date().toISOString()
        };
    },

    /**
     * Validate form before submission
     * @returns {Object} Validation result
     */
    validate() {
        const data = this.getFormData();
        const errors = [];

        if (!data.basicInfo.name?.trim()) {
            errors.push('Vui lòng nhập tên');
        }

        if (!data.basicInfo.email?.trim() || !Helpers.isValidEmail(data.basicInfo.email)) {
            errors.push('Email không hợp lệ');
        }

        if (!data.basicInfo.phone?.trim()) {
            errors.push('Vui lòng nhập số điện thoại');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    },

    /**
     * Submit confirmed CV data
     * @returns {Promise<Object>} Submission result
     */
    async submit() {
        const validation = this.validate();

        if (!validation.isValid) {
            Helpers.showToast(validation.errors[0], 'error');
            return { success: false, errors: validation.errors };
        }

        const formData = this.getFormData();

        // Save to state
        AppState.confirmedCVData = formData;

        // If there were changes, update in database
        if (AppState.cvModified && Config.FEATURES.ALLOW_CV_EDIT) {
            try {
                await CVAnalysisService.updateExtractedInfo(
                    AppState.currentCVId,
                    formData
                );
            } catch (error) {
                console.error('[Screen2] Error saving changes:', error);
            }
        }

        return { success: true, data: formData };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Screen2Component;
}
