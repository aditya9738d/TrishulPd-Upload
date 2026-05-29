import { AWS_CONFIG, getApiUrl, isAWSConfigured } from './aws-config';

export class AWSApiService {
    isConfigured: boolean;
    authToken: string | null;
    isOnline: boolean;

    constructor() {
        this.isConfigured = isAWSConfigured();
        this.authToken = null;
        this.isOnline = typeof window !== 'undefined' ? navigator.onLine : true;
        
        if (typeof window !== 'undefined') {
            window.addEventListener('online', () => this.handleOnline());
            window.addEventListener('offline', () => this.handleOffline());
        }
    }

    async request(endpoint: string, options: any = {}) {
        if (!this.isConfigured) {
            console.warn('AWS not configured. Using local storage fallback.');
            throw new Error('AWS_NOT_CONFIGURED');
        }

        const url = getApiUrl(endpoint, options.params || {});
        
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        if (this.authToken) {
            headers['Authorization'] = `Bearer ${this.authToken}`;
        }

        const fetchOptions: any = {
            method: options.method || 'GET',
            headers,
            ...options
        };

        if (options.body && typeof options.body === 'object') {
            fetchOptions.body = JSON.stringify(options.body);
        }

        try {
            const response = await this.fetchWithRetry(url, fetchOptions);
            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.message || `HTTP ${response.status}: ${response.statusText}`);
            }
            return await response.json();
        } catch (error: any) {
            console.error('API Request failed:', error);
            throw error;
        }
    }

    async fetchWithRetry(url: string, options: any): Promise<Response> {
        let lastError;
        for (let attempt = 1; attempt <= AWS_CONFIG.REQUEST.RETRY_ATTEMPTS; attempt++) {
            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), AWS_CONFIG.REQUEST.TIMEOUT);
                const response = await fetch(url, { ...options, signal: controller.signal });
                clearTimeout(timeoutId);
                return response;
            } catch (error: any) {
                lastError = error;
                if (attempt < AWS_CONFIG.REQUEST.RETRY_ATTEMPTS) {
                    await new Promise(resolve => setTimeout(resolve, AWS_CONFIG.REQUEST.RETRY_DELAY * attempt));
                }
            }
        }
        throw lastError;
    }

    async submitRecord(recordData: any): Promise<{ success: boolean; queued?: boolean; data?: any; recordId: string; message?: string }> {
        const enrichedData = {
            ...recordData,
            recordId: recordData.recordId || this.generateRecordId(),
            submissionDate: new Date().toISOString(),
            clientTimestamp: Date.now(),
            syncStatus: 'synced',
            appVersion: '1.0.0'
        };

        try {
            const response = await this.request(AWS_CONFIG.ENDPOINTS.SUBMIT_RECORD, {
                method: 'POST',
                body: enrichedData
            });
            return { success: true, data: response, recordId: enrichedData.recordId };
        } catch (error: any) {
            if (error.message === 'AWS_NOT_CONFIGURED' || !this.isOnline) {
                return this.queueForSync(enrichedData);
            }
            throw error;
        }
    }

    queueForSync(record: any): { success: boolean; queued: boolean; recordId: string; message: string } {
        const pendingKey = 'aws_pending_sync';
        const pending = JSON.parse(localStorage.getItem(pendingKey) || '[]');
        record.syncStatus = 'pending';
        record.queuedAt = new Date().toISOString();
        pending.push(record);
        localStorage.setItem(pendingKey, JSON.stringify(pending));
        this.saveToLocalStorage(record);
        return { success: true, queued: true, recordId: record.recordId, message: 'Saved locally.' };
    }

    saveToLocalStorage(record: any) {
        const records = JSON.parse(localStorage.getItem('fieldData') || '[]');
        const existingIndex = records.findIndex((r: any) => r.recordId === record.recordId);
        if (existingIndex >= 0) records[existingIndex] = record;
        else records.push(record);
        localStorage.setItem('fieldData', JSON.stringify(records));
    }

    getPendingRecords() {
        return JSON.parse(localStorage.getItem('aws_pending_sync') || '[]');
    }

    async syncPendingRecords() {
        const pendingRecords = this.getPendingRecords();
        if (pendingRecords.length === 0) return { synced: 0, failed: 0 };
        let synced = 0;
        let failed = 0;
        for (const record of pendingRecords) {
            try {
                await this.request(AWS_CONFIG.ENDPOINTS.SUBMIT_RECORD, { method: 'POST', body: record });
                this.markRecordAsSynced(record.recordId);
                synced++;
            } catch {
                failed++;
            }
        }
        return { synced, failed };
    }

    markRecordAsSynced(recordId: string) {
        const pending = this.getPendingRecords();
        const filtered = pending.filter((r: any) => r.recordId !== recordId);
        localStorage.setItem('aws_pending_sync', JSON.stringify(filtered));
        const records = JSON.parse(localStorage.getItem('fieldData') || '[]');
        const updated = records.map((r: any) => r.recordId === recordId ? { ...r, syncStatus: 'synced' } : r);
        localStorage.setItem('fieldData', JSON.stringify(updated));
    }

    handleOnline() {
        this.isOnline = true;
        this.syncPendingRecords();
    }

    handleOffline() {
        this.isOnline = false;
    }

    generateRecordId() {
        return `REC_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 9)}`.toUpperCase();
    }

    getSyncStatus() {
        const pending = this.getPendingRecords();
        return { isOnline: this.isOnline, pendingCount: pending.length };
    }
}

export const awsApiService = new AWSApiService();
