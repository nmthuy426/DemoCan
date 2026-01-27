// ========================================
// API Service - HTTP Client
// Base service for all API calls
// ========================================

const ApiService = {
    /**
     * Default headers for API requests
     */
    defaultHeaders: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    },

    /**
     * GET request
     * @param {string} url - API endpoint URL
     * @param {Object} headers - Additional headers
     * @returns {Promise<Object>} Response data
     */
    async get(url, headers = {}) {
        try {
            if (Config.DEBUG) console.log('[API] GET:', url);

            const response = await fetch(url, {
                method: 'GET',
                headers: { ...this.defaultHeaders, ...headers }
            });

            return await this._handleResponse(response);
        } catch (error) {
            return this._handleError(error, 'GET', url);
        }
    },

    /**
     * POST request
     * @param {string} url - API endpoint URL
     * @param {Object} data - Request body
     * @param {Object} headers - Additional headers
     * @returns {Promise<Object>} Response data
     */
    async post(url, data, headers = {}) {
        try {
            if (Config.DEBUG) console.log('[API] POST:', url, data);

            const response = await fetch(url, {
                method: 'POST',
                headers: { ...this.defaultHeaders, ...headers },
                body: JSON.stringify(data)
            });

            return await this._handleResponse(response);
        } catch (error) {
            return this._handleError(error, 'POST', url);
        }
    },

    /**
     * PUT request
     * @param {string} url - API endpoint URL
     * @param {Object} data - Request body
     * @param {Object} headers - Additional headers
     * @returns {Promise<Object>} Response data
     */
    async put(url, data, headers = {}) {
        try {
            if (Config.DEBUG) console.log('[API] PUT:', url, data);

            const response = await fetch(url, {
                method: 'PUT',
                headers: { ...this.defaultHeaders, ...headers },
                body: JSON.stringify(data)
            });

            return await this._handleResponse(response);
        } catch (error) {
            return this._handleError(error, 'PUT', url);
        }
    },

    /**
     * PATCH request
     * @param {string} url - API endpoint URL
     * @param {Object} data - Request body
     * @param {Object} headers - Additional headers
     * @returns {Promise<Object>} Response data
     */
    async patch(url, data, headers = {}) {
        try {
            if (Config.DEBUG) console.log('[API] PATCH:', url, data);

            const response = await fetch(url, {
                method: 'PATCH',
                headers: { ...this.defaultHeaders, ...headers },
                body: JSON.stringify(data)
            });

            return await this._handleResponse(response);
        } catch (error) {
            return this._handleError(error, 'PATCH', url);
        }
    },

    /**
     * DELETE request
     * @param {string} url - API endpoint URL
     * @param {Object} headers - Additional headers
     * @returns {Promise<Object>} Response data
     */
    async delete(url, headers = {}) {
        try {
            if (Config.DEBUG) console.log('[API] DELETE:', url);

            const response = await fetch(url, {
                method: 'DELETE',
                headers: { ...this.defaultHeaders, ...headers }
            });

            return await this._handleResponse(response);
        } catch (error) {
            return this._handleError(error, 'DELETE', url);
        }
    },

    /**
     * Upload file (multipart/form-data)
     * @param {string} url - API endpoint URL
     * @param {FormData} formData - Form data with file
     * @param {Function} onProgress - Progress callback
     * @returns {Promise<Object>} Response data
     */
    async upload(url, formData, onProgress = null) {
        try {
            if (Config.DEBUG) console.log('[API] UPLOAD:', url);

            // Use XMLHttpRequest for progress tracking
            return new Promise((resolve, reject) => {
                const xhr = new XMLHttpRequest();

                xhr.open('POST', url, true);

                // Progress tracking
                if (onProgress) {
                    xhr.upload.onprogress = (e) => {
                        if (e.lengthComputable) {
                            const percent = Math.round((e.loaded / e.total) * 100);
                            onProgress(percent);
                        }
                    };
                }

                xhr.onload = () => {
                    if (xhr.status >= 200 && xhr.status < 300) {
                        try {
                            resolve(JSON.parse(xhr.responseText));
                        } catch {
                            resolve({ success: true });
                        }
                    } else {
                        reject(new Error(`Upload failed: ${xhr.status}`));
                    }
                };

                xhr.onerror = () => reject(new Error('Network error during upload'));
                xhr.send(formData);
            });
        } catch (error) {
            return this._handleError(error, 'UPLOAD', url);
        }
    },

    /**
     * Handle API response
     * @param {Response} response - Fetch response
     * @returns {Promise<Object>} Parsed response data
     */
    async _handleResponse(response) {
        const contentType = response.headers.get('content-type');

        if (!response.ok) {
            const error = new Error(`API Error: ${response.status} ${response.statusText}`);
            error.status = response.status;

            if (contentType && contentType.includes('application/json')) {
                error.data = await response.json();
            }

            throw error;
        }

        if (contentType && contentType.includes('application/json')) {
            return await response.json();
        }

        return await response.text();
    },

    /**
     * Handle API errors
     * @param {Error} error - Error object
     * @param {string} method - HTTP method
     * @param {string} url - Request URL
     */
    _handleError(error, method, url) {
        console.error(`[API Error] ${method} ${url}:`, error);

        // You can add custom error handling here
        // e.g., show toast notification, redirect to login, etc.

        throw error;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ApiService;
}
