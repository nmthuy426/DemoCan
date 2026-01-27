// ========================================
// PDF Service - File Upload & Display Handler
// UI/UX only - actual parsing done by backend ML
// ========================================

const PDFService = {
    currentPDFUrl: null,

    /**
     * Validate PDF file
     * @param {File} file - File to validate
     * @returns {Object} - Validation result
     */
    validateFile(file) {
        const errors = [];

        if (!file) {
            errors.push('Vui lòng chọn file');
            return { isValid: false, errors };
        }

        if (file.type !== 'application/pdf') {
            errors.push('Chỉ chấp nhận file PDF');
        }

        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
            errors.push('File không được vượt quá 5MB');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    },

    /**
     * Process uploaded PDF file (UI handling only)
     * Actual extraction is done by backend ML system
     * @param {File} file - PDF file
     * @returns {Promise<Object>} - File info for UI display
     */
    async processCV(file) {
        // Validate
        const validation = this.validateFile(file);
        if (!validation.isValid) {
            throw new Error(validation.errors[0]);
        }

        // Return file info for UI
        // Actual CV data will come from backend after upload
        return {
            fileInfo: {
                name: file.name,
                size: file.size,
                type: file.type,
                uploadedAt: new Date().toISOString()
            },
            // Placeholder - actual data comes from backend ML
            status: 'uploaded',
            message: 'File uploaded successfully. Waiting for backend processing.'
        };
    },

    /**
     * Display PDF in the viewer
     * @param {File} file - PDF file to display
     * @param {Object} options - Display options
     * @returns {Promise<boolean>} - Success status
     */
    async displayPDF(file, options = {}) {
        const {
            containerId = 'cvDocumentViewer',
            iframeId = 'pdfViewer',
            placeholderId = 'pdfPlaceholder',
            filenameDisplayId = 'cvFilenameDisplay'
        } = options;

        try {
            // Validate file first
            const validation = this.validateFile(file);
            if (!validation.isValid) {
                throw new Error(validation.errors[0]);
            }

            const container = document.getElementById(containerId);
            const iframe = document.getElementById(iframeId);
            const placeholder = document.getElementById(placeholderId);
            const filenameDisplay = document.getElementById(filenameDisplayId);

            if (!container || !iframe) {
                console.error('[PDFService] PDF viewer elements not found');
                return false;
            }

            // Revoke previous URL if exists
            this.cleanup();

            // Create blob URL for the PDF
            this.currentPDFUrl = URL.createObjectURL(file);

            // Hide placeholder, show iframe
            if (placeholder) {
                placeholder.style.display = 'none';
            }

            // Set iframe source
            iframe.src = this.currentPDFUrl;
            iframe.style.display = 'block';

            // Display filename
            if (filenameDisplay) {
                filenameDisplay.textContent = file.name;
                filenameDisplay.title = file.name;
            }

            if (Config.DEBUG) {
                console.log('[PDFService] PDF displayed:', file.name);
            }

            return true;

        } catch (error) {
            console.error('[PDFService] Error displaying PDF:', error);
            return false;
        }
    },

    /**
     * Display PDF from URL (for remote files)
     * @param {string} url - URL of the PDF
     * @param {string} filename - Filename to display
     * @param {Object} options - Display options
     * @returns {boolean} - Success status
     */
    displayPDFFromUrl(url, filename = 'CV.pdf', options = {}) {
        const {
            iframeId = 'pdfViewer',
            placeholderId = 'pdfPlaceholder',
            filenameDisplayId = 'cvFilenameDisplay'
        } = options;

        try {
            const iframe = document.getElementById(iframeId);
            const placeholder = document.getElementById(placeholderId);
            const filenameDisplay = document.getElementById(filenameDisplayId);

            if (!iframe) {
                console.error('[PDFService] PDF iframe not found');
                return false;
            }

            // Hide placeholder, show iframe
            if (placeholder) {
                placeholder.style.display = 'none';
            }

            // Set iframe source
            iframe.src = url;
            iframe.style.display = 'block';

            // Display filename
            if (filenameDisplay) {
                filenameDisplay.textContent = filename;
                filenameDisplay.title = filename;
            }

            return true;

        } catch (error) {
            console.error('[PDFService] Error displaying PDF from URL:', error);
            return false;
        }
    },

    /**
     * Hide PDF viewer and show placeholder
     * @param {Object} options - Element IDs
     */
    hidePDF(options = {}) {
        const {
            iframeId = 'pdfViewer',
            placeholderId = 'pdfPlaceholder',
            filenameDisplayId = 'cvFilenameDisplay'
        } = options;

        const iframe = document.getElementById(iframeId);
        const placeholder = document.getElementById(placeholderId);
        const filenameDisplay = document.getElementById(filenameDisplayId);

        if (iframe) {
            iframe.style.display = 'none';
            iframe.src = '';
        }

        if (placeholder) {
            placeholder.style.display = 'block';
        }

        if (filenameDisplay) {
            filenameDisplay.textContent = '';
        }

        this.cleanup();
    },

    /**
     * Clean up blob URLs to prevent memory leaks
     */
    cleanup() {
        if (this.currentPDFUrl) {
            URL.revokeObjectURL(this.currentPDFUrl);
            this.currentPDFUrl = null;
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PDFService;
}
