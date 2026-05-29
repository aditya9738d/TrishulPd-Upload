import React, { useState, useEffect } from 'react';
import { AutocompleteInput } from '../AutocompleteInput';
import { TREATMENT_COUNT_OPTIONS, APPLICATION_CROP_STAGE_OPTIONS, APPLICATION_NUMBER_OPTIONS, APPLICATION_METHOD_OPTIONS } from '@/lib/constants';

interface Section3Props {
    formData: any;
    onUpdate: (section: any, data: any) => void;
    onNext: () => void;
    onBack: () => void;
    isExcelMode?: boolean;
}

export const Section3ExecutionData: React.FC<Section3Props> = ({ formData, onUpdate, onNext, onBack, isExcelMode }) => {
    const treatments = formData.treatments || [];
    const application = formData.application || {};
    const [treatmentCount, setTreatmentCount] = useState('');

    useEffect(() => {
        const countMatch = treatmentCount.match(/\d+/);
        const count = countMatch ? parseInt(countMatch[0]) : 0;
        
        if (count > 0 && treatments.length !== count) {
            const newData = [...treatments];
            if (newData.length < count) {
                for (let i = newData.length; i < count; i++) {
                    newData.push({
                        no: `T${i + 1}`,
                        treatment: i === 0 ? 'Farmer practice' : '',
                        dosage: '',
                        unit: 'ml/L'
                    });
                }
            } else {
                newData.splice(count);
            }
            onUpdate('treatments', newData);
        }
    }, [treatmentCount]);

    const handleCellChange = (index: number, field: string, value: string) => {
        const newData = [...treatments];
        newData[index] = { ...newData[index], [field]: value };
        onUpdate('treatments', newData);
    };

    return (
        <div className="step active">
            <div className="form-section-title">3.1 TREATMENT REGIMEN</div>
            <div className={`form-section ${isExcelMode ? 'excel-mode' : ''}`}>
                <AutocompleteInput
                    id="treatmentCount"
                    label="Number of Treatments"
                    placeholder="Select..."
                    options={TREATMENT_COUNT_OPTIONS}
                    value={treatmentCount}
                    onChange={setTreatmentCount}
                />

                {treatments.length > 0 && (
                    <div className="treatment-table-container" style={{ marginTop: '1.5rem' }}>
                        <table className="treatment-table">
                            <thead>
                                <tr>
                                    <th style={{ width: '60px' }}>No.</th>
                                    <th>Treatment</th>
                                    <th style={{ width: '120px' }}>Dosage</th>
                                    <th style={{ width: '120px' }}>Unit</th>
                                </tr>
                            </thead>
                            <tbody>
                                {treatments.map((row: any, idx: number) => (
                                    <tr key={idx}>
                                        <td><strong>{row.no}</strong></td>
                                        <td>
                                            <input 
                                                type="text" 
                                                className="table-input" 
                                                value={row.treatment} 
                                                onChange={(e) => handleCellChange(idx, 'treatment', e.target.value)}
                                            />
                                        </td>
                                        <td>
                                            <input 
                                                type="text" 
                                                className="table-input" 
                                                value={row.dosage} 
                                                onChange={(e) => handleCellChange(idx, 'dosage', e.target.value)}
                                            />
                                        </td>
                                        <td>
                                            <input 
                                                type="text" 
                                                className="table-input" 
                                                value={row.unit} 
                                                onChange={(e) => handleCellChange(idx, 'unit', e.target.value)}
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <div className="form-section-title">3.2 APPLICATION DETAILS</div>
            <div className="form-section">
                <div className="form-row two-col">
                    <AutocompleteInput
                        id="appCropStage"
                        label="Crop Stage"
                        placeholder="Select..."
                        options={APPLICATION_CROP_STAGE_OPTIONS}
                        value={application.cropStage || ''}
                        onChange={(val) => onUpdate('application', { ...application, cropStage: val })}
                    />
                    <AutocompleteInput
                        id="appNumber"
                        label="Application No."
                        placeholder="Select..."
                        options={APPLICATION_NUMBER_OPTIONS}
                        value={application.appNumber || ''}
                        onChange={(val) => onUpdate('application', { ...application, appNumber: val })}
                    />
                </div>
                <div className="form-row two-col">
                    <AutocompleteInput
                        id="appMethod"
                        label="Application Method"
                        placeholder="Select..."
                        options={APPLICATION_METHOD_OPTIONS}
                        value={application.method || ''}
                        onChange={(val) => onUpdate('application', { ...application, method: val })}
                    />
                    <div className="form-group">
                        <label className="form-label">Date of Application</label>
                        <input 
                            type="date" 
                            className="form-input" 
                            value={application.date || ''} 
                            onChange={(e) => onUpdate('application', { ...application, date: e.target.value })}
                        />
                    </div>
                </div>
            </div>

            <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={onBack}>← Back</button>
                <button type="button" className="btn btn-primary" onClick={onNext}>Next: Final Review →</button>
            </div>
        </div>
    );
};
