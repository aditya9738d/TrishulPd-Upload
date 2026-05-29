export const AWS_CONFIG = {
    API_GATEWAY_URL: 'YOUR_API_GATEWAY_URL',
    API_STAGE: 'prod',
    REGION: 'ap-south-1',
    COGNITO: {
        USER_POOL_ID: 'YOUR_USER_POOL_ID',
        CLIENT_ID: 'YOUR_CLIENT_ID',
        IDENTITY_POOL_ID: 'YOUR_IDENTITY_POOL_ID'
    },
    S3: {
        BUCKET_NAME: 'trishul-biotech-field-data',
        FOLDERS: {
            EXCEL_FILES: 'uploads/excel/',
            IMAGES: 'uploads/images/',
            REPORTS: 'reports/'
        }
    },
    DYNAMODB: {
        FIELD_DATA_TABLE: 'FieldDataRecords',
        EMPLOYEES_TABLE: 'Employees',
        SYNC_LOG_TABLE: 'SyncLogs'
    },
    ENDPOINTS: {
        SUBMIT_RECORD: '/records',
        GET_RECORDS: '/records',
        GET_RECORD_BY_ID: '/records/{id}',
        UPDATE_RECORD: '/records/{id}',
        DELETE_RECORD: '/records/{id}',
        SYNC_RECORDS: '/records/sync',
        BULK_UPLOAD: '/records/bulk',
        GET_UPLOAD_URL: '/files/upload-url',
        GET_DOWNLOAD_URL: '/files/download-url',
        GET_EMPLOYEES: '/employees',
        HEALTH: '/health'
    },
    REQUEST: {
        TIMEOUT: 30000,
        RETRY_ATTEMPTS: 3,
        RETRY_DELAY: 1000
    }
};

export function getApiUrl(endpoint: string, params: Record<string, string> = {}) {
    let url = `${AWS_CONFIG.API_GATEWAY_URL}${endpoint}`;
    Object.keys(params).forEach(key => {
        url = url.replace(`{${key}}`, params[key]);
    });
    return url;
}

export function isAWSConfigured() {
    return AWS_CONFIG.API_GATEWAY_URL !== 'YOUR_API_GATEWAY_URL' &&
           AWS_CONFIG.API_GATEWAY_URL !== '';
}
