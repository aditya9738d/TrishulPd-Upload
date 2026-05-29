'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/auth-context';

interface Submission {
    recordId: string;
    employeeName: string;
    farmerName: string;
    crop: string;
    date: string;
    status: 'Pending' | 'Accepted' | 'Rejected' | 'Needs Revision';
    zone: string;
}

export const Dashboard = ({ onEdit }: { onEdit?: (record: any) => void }) => {
    const { user, canEdit, canReview } = useAuth();
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [rawRecords, setRawRecords] = useState<any[]>([]);

    useEffect(() => {
        // Load real submissions from fieldData
        const fieldData = JSON.parse(localStorage.getItem('fieldData') || '[]');
        setRawRecords(fieldData);
        
        // Mock some base data if empty
        const baseSubmissions: Submission[] = [
            { recordId: 'REC-001', employeeName: 'Kannan S', farmerName: 'Rajesh Kumar', crop: 'Rice', date: '2024-05-15', status: 'Pending', zone: 'West' },
        ];

        const realSubmissions: Submission[] = fieldData.map((record: any) => ({
            recordId: record.recordId,
            employeeName: record.employee?.name || 'Unknown',
            farmerName: record.farmer?.name || 'Unknown',
            crop: record.crop?.name || 'Unknown',
            date: record.submissionDate ? record.submissionDate.split('T')[0] : 'N/A',
            status: record.syncStatus === 'pending' ? 'Pending' : 'Accepted',
            zone: record.employee?.zone || 'N/A'
        }));

        setSubmissions([...realSubmissions, ...baseSubmissions]);
    }, []);

    const handleEdit = (id: string) => {
        const record = rawRecords.find(r => r.recordId === id);
        if (record && onEdit) {
            onEdit(record);
        } else if (!record) {
            alert('Cannot edit historical mock data. Please edit a real submission.');
        }
    };

    const handleAction = (id: string, action: Submission['status']) => {
        setSubmissions(prev => prev.map(s => s.recordId === id ? { ...s, status: action } : s));
    };

    return (
        <div className="dashboard-content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b' }}>Trial Submissions</h2>
                    <p style={{ color: '#64748b' }}>Manage and review field data from your zone ({user?.zone})</p>
                </div>
                <div style={{ background: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.875rem', fontWeight: '600' }}>
                    Role: {user?.role}
                </div>
            </div>

            <div className="form-section" style={{ padding: 0, overflow: 'hidden' }}>
                <table className="treatment-table" style={{ margin: 0 }}>
                    <thead>
                        <tr>
                            <th>Record ID</th>
                            <th>Employee</th>
                            <th>Farmer</th>
                            <th>Crop</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {submissions.map((s) => (
                            <tr key={s.recordId}>
                                <td><strong>{s.recordId}</strong></td>
                                <td>{s.employeeName}</td>
                                <td>{s.farmerName}</td>
                                <td>{s.crop}</td>
                                <td>{s.date}</td>
                                <td>
                                    <span style={{ 
                                        padding: '0.25rem 0.75rem', 
                                        borderRadius: '12px', 
                                        fontSize: '0.75rem', 
                                        fontWeight: '600',
                                        background: s.status === 'Accepted' ? '#dcfce7' : s.status === 'Rejected' ? '#fee2e2' : '#fef9c3',
                                        color: s.status === 'Accepted' ? '#166534' : s.status === 'Rejected' ? '#991b1b' : '#854d0e'
                                    }}>
                                        {s.status}
                                    </span>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        {canEdit && (
                                            <button 
                                                className="btn btn-secondary" 
                                                style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} 
                                                onClick={() => handleEdit(s.recordId)}
                                            >
                                                Edit
                                            </button>
                                        )}
                                        {canReview && s.status === 'Pending' && (
                                            <>
                                                <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', background: '#22c55e' }} onClick={() => handleAction(s.recordId, 'Accepted')}>
                                                    Accept
                                                </button>
                                                <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', background: '#ef4444' }} onClick={() => handleAction(s.recordId, 'Rejected')}>
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
