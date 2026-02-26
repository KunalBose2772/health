import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const apiClient = axios.create({
    baseURL: `${BASE_URL}/api/v1`,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: false,
});

// ─── Request Interceptor: Attach JWT ───────────────────────────
apiClient.interceptors.request.use(
    (config) => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('hms_access_token');
            const slug = localStorage.getItem('hms_tenant_slug');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            if (slug) {
                config.headers['X-Tenant-Slug'] = slug;
            }
        }
        return config;
    },
    (error) => Promise.reject(error),
);

// ─── Response Interceptor: Auto Refresh Tokens ─────────────────
apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshToken = localStorage.getItem('hms_refresh_token');
                if (!refreshToken) throw new Error('No refresh token');

                const response = await axios.post(`${BASE_URL}/api/v1/auth/refresh`, {
                    refreshToken,
                });

                const { accessToken } = response.data;
                localStorage.setItem('hms_access_token', accessToken);
                originalRequest.headers.Authorization = `Bearer ${accessToken}`;

                return apiClient(originalRequest);
            } catch {
                // Refresh failed — redirect to login
                localStorage.removeItem('hms_access_token');
                localStorage.removeItem('hms_refresh_token');
                window.location.href = '/login';
            }
        }

        return Promise.reject(error);
    },
);

// ─── API Helpers ────────────────────────────────────────────────
export const patientsApi = {
    getAll: (params?: Record<string, any>) => apiClient.get('/patients', { params }),
    getOne: (id: string) => apiClient.get(`/patients/${id}`),
    create: (data: any) => apiClient.post('/patients', data),
    update: (id: string, data: any) => apiClient.put(`/patients/${id}`, data),
    delete: (id: string) => apiClient.delete(`/patients/${id}`),
    getVisits: (id: string, params?: any) => apiClient.get(`/patients/${id}/visits`, { params }),
    getInvoices: (id: string) => apiClient.get(`/patients/${id}/invoices`),
};

export const appointmentsApi = {
    getAll: (params?: any) => apiClient.get('/appointments', { params }),
    getOne: (id: string) => apiClient.get(`/appointments/${id}`),
    create: (data: any) => apiClient.post('/appointments', data),
    update: (id: string, data: any) => apiClient.put(`/appointments/${id}`, data),
    cancel: (id: string) => apiClient.post(`/appointments/${id}/cancel`),
    getSlots: (params: any) => apiClient.get('/appointments/slots', { params }),
};

export const billingApi = {
    getInvoices: (params?: any) => apiClient.get('/invoices', { params }),
    getOne: (id: string) => apiClient.get(`/invoices/${id}`),
    create: (data: any) => apiClient.post('/invoices', data),
    addPayment: (id: string, data: any) => apiClient.post(`/invoices/${id}/payments`, data),
    getPdf: (id: string) => apiClient.get(`/invoices/${id}/pdf`, { responseType: 'blob' }),
};

export const authApi = {
    login: (data: any) => apiClient.post('/auth/login', data),
    superLogin: (data: any) => apiClient.post('/auth/super/login', data),
    refresh: (refreshToken: string) => apiClient.post('/auth/refresh', { refreshToken }),
    logout: () => apiClient.post('/auth/logout'),
};

export default apiClient;
