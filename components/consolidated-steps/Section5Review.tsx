import React from 'react';

interface Section5Props {
    formData: any;
    onSubmit: () => void;
    onBack: () => void;
    isSubmitting: boolean;
}

export const Section5Review: React.FC<Section5Props> = ({ formData, onSubmit, onBack, isSubmitting }) => {
    
    const renderSummarySection = (title: string, data: any) => {
        if (!data) return null;
        return (
            <div className="summary-section">
                <h4 className="summary-section-title">{title}</h4>
                <table className="summary-table">
                    <tbody>
                        {Object.entries(data).map(([key, value]) => {
                            if (typeof value === 'object') return null;
                            return (
                                <tr key={key}>
                                    <td>{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</td>
                                    <td>{String(value)}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <div className="step active">
            <div className="form-section-title">5. FINAL REVIEW & SUBMISSION</div>
            <div className="form-section">
                <div className="summary-sections">
                    {renderSummarySection('Employee Details', formData.employee)}
                    {renderSummarySection('Location Details', formData.location)}
                    {renderSummarySection('Study Details', formData.study)}
                    {renderSummarySection('Crop Details', formData.crop)}
                    {renderSummarySection('Farmer Details', formData.farmer)}
                    {renderSummarySection('Trial Details', formData.pillar)}
                    {renderSummarySection('Product Details', formData.product)}
                    {renderSummarySection('Application Details', formData.application)}

                    <div className="summary-section">
                        <h4 className="summary-section-title">Recorded Observations</h4>
                        {formData.observations && Object.keys(formData.observations).length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {Object.entries(formData.observations).map(([app, params]: [string, any]) => (
                                    <div key={app} style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                                        <div style={{ fontWeight: '700', marginBottom: '0.5rem' }}>{app}</div>
                                        {Object.entries(params).map(([param, times]: [string, any]) => (
                                            <div key={param} style={{ marginLeft: '1rem', marginBottom: '0.5rem' }}>
                                                <div style={{ fontSize: '0.875rem', color: '#2a9d8f', fontWeight: '600' }}>{param}</div>
                                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
                                                    {Object.keys(times).map(time => (
                                                        <span key={time} style={{ fontSize: '0.75rem', background: '#f1f5f9', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                                                            {time}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{ fontStyle: 'italic', color: '#64748b' }}>No observations recorded.</div>
                        )}
                    </div>
                </div>
            </div>

            <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={onBack}>← Back</button>
                <button 
                    type="button" 
                    className="btn btn-primary" 
                    onClick={onSubmit}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Submitting...' : 'Confirm & Submit'}
                </button>
            </div>
        </div>
    );
};
