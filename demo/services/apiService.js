// ========================================
// API Service
// Generic HTTP request handler
// ========================================

const ApiService = {
    /**
     * GET request
     * @param {string} url 
     * @returns {Promise<any>}
     */
    async get(url) {
        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            return await this.handleResponse(response);
        } catch (error) {
            console.error('[ApiService] GET error:', error);
            throw error;
        }
    },

    /**
     * POST request
     * @param {string} url 
     * @param {Object} data 
     * @returns {Promise<any>}
     */
    async post(url, data) {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            return await this.handleResponse(response);
        } catch (error) {
            console.error('[ApiService] POST error:', error);
            throw error;
        }
    },

    /**
     * Handle API response
     * @param {Response} response 
     */
    async handleResponse(response) {
        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Unknown error' }));
            throw new Error(error.message || `HTTP Error ${response.status}`);
        }
        return await response.json();
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ApiService;
}
