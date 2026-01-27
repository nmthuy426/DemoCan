// ========================================
// CV Analysis Service
// Handles CV upload, extraction and analysis logic
// ========================================

const CVAnalysisService = {
    /**
     * Upload CV File
     * @param {File} file 
     * @returns {Promise<{cvId: string}>}
     */
    async uploadCV(file) {
        if (Config.DEBUG) console.log('[CVService] Uploading:', file.name);

        if (Config.USE_MOCK_DATA) {
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 800));
            // USE FILENAME AS ID to enable mapping to specific mock data
            return {
                success: true,
                cvId: file.name,
                message: 'Upload successful (Mock)'
            };
        }

        const formData = new FormData();
        formData.append('file', file);

        return await ApiService.post(Config.getApiUrl(Config.API.CV.UPLOAD), formData);
        // Note: Real ApiService.post might need FormData adjustment but for now this is mocked
    },

    /**
     * Extract Information from CV
     * @param {string} cvId - In Mock mode, this is the filename
     * @returns {Promise<Object>} Extracted CV Data
     */
    async extractInfo(cvId) {
        if (Config.DEBUG) console.log('[CVService] Extracting info for:', cvId);

        if (Config.USE_MOCK_DATA) {
            await new Promise(resolve => setTimeout(resolve, 1000));

            try {
                // Determine mock file based on filename pattern
                let jsonName = 'default.json';
                const lowerId = cvId.toLowerCase();

                if (lowerId.includes('senior')) jsonName = 'senior.json';
                else if (lowerId.includes('junior')) jsonName = 'junior.json';

                // Fetch the JSON file from CV specific folder
                console.log(`[CVService] Fetching mock data: data/mocks/cv/${jsonName}`);
                const response = await fetch(`data/mocks/cv/${jsonName}`);

                if (!response.ok) {
                    throw new Error(`Mock file ${jsonName} not found`);
                }

                return await response.json();
            } catch (error) {
                console.warn('[CVService] Failed to load specific mock, falling back to default:', error);
                const defaultResp = await fetch('data/mocks/cv/default.json');
                return await defaultResp.json();
            }
        }

        return await ApiService.get(Config.getApiUrl(Config.API.CV.EXTRACT, { id: cvId }));
    },

    /**
     * Analyze CV against Job Description
     * @param {string} cvId 
     * @returns {Promise<Object>} Analysis Result
     */
    async analyzeCV(cvId) {
        if (Config.DEBUG) console.log('[CVService] Analyzing:', cvId);

        if (Config.USE_MOCK_DATA) {
            await new Promise(resolve => setTimeout(resolve, 2000));

            try {
                // Fetch analysis mock data map to filename
                let jsonName = 'default.json'; // Default name
                const lowerId = cvId.toLowerCase();

                if (lowerId.includes('senior')) jsonName = 'senior.json';
                else if (lowerId.includes('junior')) jsonName = 'junior.json';

                console.log(`[CVService] Fetching analysis data: data/mocks/analysis/${jsonName}`);
                const response = await fetch(`data/mocks/analysis/${jsonName}`);

                if (!response.ok) {
                    throw new Error(`Analysis file ${jsonName} not found`);
                }

                return await response.json();
            } catch (error) {
                console.error('[CVService] Failed to load analysis mock, falling back to default:', error);
                // Fallback to default
                const def = await fetch('data/mocks/analysis/default.json');
                return await def.json();
            }
        }

        return await ApiService.post(Config.getApiUrl(Config.API.CV.ANALYZE, { id: cvId }), {});
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CVAnalysisService;
}
