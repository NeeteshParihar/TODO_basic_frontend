import axios from 'axios';
import refreshAccessToken from './refreshtokens';

const api = axios.create({
    baseURL: 'http://localhost:3000/api',
    withCredentials: true, // Crucial for sending cookies (if using them for refresh tokens)
});

// Flag to prevent multiple simultaneous refresh token requests
let isRefreshing = false;
// Queue to hold requests that come in while token is refreshing
let failedQueue: { resolve: (value?: unknown) => void, reject: (reason?: any) => void }[] = [];

const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });

    failedQueue = [];
};

api.interceptors.response.use(
    (response) => response, 
    async (error) => {
        
        const originalRequest = error.config;

        // Check if error is 401 (Unauthorized) and we haven't retried yet
        if (error.response?.status === 401 && !originalRequest._retry) {

            // If a refresh is already in progress, add this request to the queue
            if (isRefreshing) {
                return new Promise(function(resolve, reject) {
                    failedQueue.push({ resolve, reject });
                }).then(() => {
                    return api(originalRequest);
                }).catch(err => {
                    return Promise.reject(err);
                });
            }

            originalRequest._retry = true; // Mark to avoid infinite loops
            isRefreshing = true;

            try {
                // Attempt to refresh tokens using the dedicated service
                await refreshAccessToken();

                // Token refreshed successfully, process queued requests
                processQueue(null);

                // Retry the original request with the new session
                return api(originalRequest);
            } catch (refreshError) {
                // If the Refresh Token itself is expired/invalid
                console.error("Session expired. Please login again.");
                
                // Reject all queued requests
                processQueue(refreshError, null);

                // Redirect to login or clear local state
                window.location.href = '/login';
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export default api;
