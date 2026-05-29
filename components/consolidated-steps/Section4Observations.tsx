import React, { useState, useEffect, useMemo } from 'react';
import { AutocompleteInput } from '../AutocompleteInput';
import { SpreadsheetPopup } from '../SpreadsheetPopup';
import { OBSERVATION_PARAMETER_DATA } from '@/lib/constants';

interface Section4Props {
    formData: any;
    onUpdate: (section: any, data: any) => void;
    onNext: () => void;
    onBack: () => void;
    isExcelMode?: boolean;
}

const TIME_POINTS = [
    '0 DAT', '3 DAT', '7 DAT', '10 DAT', '12 DAT', '14 DAT', '15 DAT', '21 DAT', '28 DAT', 'Harvest'
];

export const Section4Observations: React.FC<Section4Props> = ({ formData, onUpdate, onNext, onBack, isExcelMode }) => {
    const treatments = formData.treatments || [];
    const observations = formData.observations || {};
    
    // UI Local State
    const [selectedApp, setSelectedApp] = useState(formData.application?.appNumber || '');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedSubCategory, setSelectedSubCategory] = useState('');
    const [selectedParam, setSelectedParam] = useState('');
    const [selectedTimePoint, setSelectedTimePoint] = useState('');
    const [currentTableData, setCurrentTableData] = useState<any[]>([]);
    const [showSpreadsheet, setShowSpreadsheet] = useState(false);

    // Sync with Step 3 if application changes and no selection was made
    useEffect(() => {
        if (formData.application?.appNumber && !selectedApp) {
            setSelectedApp(formData.application.appNumber);
        }
    }, [formData.application?.appNumber]);

    // Memoize apps to prevent infinite loops in AutocompleteInput
    const apps = useMemo(() => [
        formData.application?.appNumber || 'Application 1',
        'Application 2',
        'Application 3'
    ].filter(Boolean), [formData.application?.appNumber]);
    
    // Hierarchical Options
    const categories = useMemo(() => Object.keys(OBSERVATION_PARAMETER_DATA), []);
    const subCategories = useMemo(() => selectedCategory ? Object.keys(OBSERVATION_PARAMETER_DATA[selectedCategory]) : [], [selectedCategory]);
    const parameters = useMemo(() => (selectedCategory && selectedSubCategory) ? OBSERVATION_PARAMETER_DATA[selectedCategory][selectedSubCategory] : [], [selectedCategory, selectedSubCategory]);

    // Initialize table when selection changes
    useEffect(() => {
        if (selectedApp && selectedParam && selectedTimePoint) {
            const existing = observations[selectedApp]?.[selectedParam]?.[selectedTimePoint];
            if (existing) {
                // Important: Clone to avoid direct state mutation issues
                setCurrentTableData(JSON.parse(JSON.stringify(existing.treatments)));
            } else {
                // Pre-fill with treatments - ensure treatments is an array
                const treatmentList = Array.isArray(treatments) ? treatments : [];
                const initial = treatmentList.map((t: any) => ({
                    no: t.no || '',
                    treatment: t.treatment || '',
                    r1: { p1: '', p2: '' },
                    r2: { p1: '', p2: '' },
                    r3: { p1: '', p2: '' },
                    avg: 0
                }));
                setCurrentTableData(initial);
            }
        }
    }, [selectedApp, selectedParam, selectedTimePoint, Array.isArray(treatments) ? treatments.length : 0]);

    const handleValueChange = (idx: number, r: string, p: string, val: string) => {
        const newData = [...currentTableData];
        const row = { ...newData[idx], [r]: { ...newData[idx][r], [p]: val } };
        
        // Calculate averages for each Replicate
        const r1Avg = ((parseFloat(row.r1.p1) || 0) + (parseFloat(row.r1.p2) || 0)) / 2;
        const r2Avg = ((parseFloat(row.r2.p1) || 0) + (parseFloat(row.r2.p2) || 0)) / 2;
        const r3Avg = ((parseFloat(row.r3.p1) || 0) + (parseFloat(row.r3.p2) || 0)) / 2;
        
        // Calculate Total Average
        const totalAvg = (r1Avg + r2Avg + r3Avg) / 3;
        row.avg = totalAvg.toFixed(2);
        
        // Calculate Standard Deviation (Sample SD)
        const vals = [r1Avg, r2Avg, r3Avg];
        const mean = totalAvg;
        const variance = vals.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (vals.length - 1);
        row.sd = Math.sqrt(variance).toFixed(2);
        
        newData[idx] = row;

        // Recalculate % Change for ALL rows relative to T1 (Control)
        const t1Avg = parseFloat(newData[0]?.avg) || 0;
        const updatedData = newData.map(r => {
            const rowAvg = parseFloat(r.avg) || 0;
            const percentChange = t1Avg !== 0 ? ((rowAvg - t1Avg) / t1Avg) * 100 : 0;
            return { ...r, percentChange: percentChange.toFixed(2) };
        });
        
        setCurrentTableData(updatedData);
    };

    const saveObservation = () => {
        // Deep clone to avoid direct state mutation issues
        const updatedObs = JSON.parse(JSON.stringify(observations));
        
        if (!updatedObs[selectedApp]) updatedObs[selectedApp] = {};
        if (!updatedObs[selectedApp][selectedParam]) updatedObs[selectedApp][selectedParam] = {};
        
        updatedObs[selectedApp][selectedParam][selectedTimePoint] = {
            treatments: JSON.parse(JSON.stringify(currentTableData)),
            date: new Date().toISOString()
        };
        
        onUpdate('observations', updatedObs);
        alert('Observation saved successfully!');
    };

    return (
        <div className="step active">
            <div className="form-section-title">4.1 PREVIOUS OBSERVATIONS</div>
            <div className="form-section">
                {Object.keys(observations).length === 0 ? (
                    <div style={{ color: '#64748b', fontStyle: 'italic', padding: '1rem', textAlign: 'center' }}>
                        No observations recorded yet.
                    </div>
                ) : (
                    <div className="previous-obs-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {Object.entries(observations).map(([app, params]: [string, any]) => (
                            Object.entries(params).map(([param, times]: [string, any]) => (
                                Object.keys(times).map(time => (
                                    <div key={`${app}-${param}-${time}`} style={{ 
                                        display: 'flex', 
                                        justifyContent: 'space-between', 
                                        alignItems: 'center',
                                        padding: '0.75rem 1rem',
                                        background: '#f8fafc',
                                        borderRadius: '8px',
                                        border: '1px solid #e2e8f0'
                                    }}>
                                        <div>
                                            <span style={{ fontWeight: '700', color: '#1e293b' }}>{app}</span>
                                            <span style={{ margin: '0 0.5rem', color: '#cbd5e1' }}>|</span>
                                            <span style={{ color: '#2a9d8f', fontWeight: '600' }}>{param}</span>
                                            <span style={{ margin: '0 0.5rem', color: '#cbd5e1' }}>|</span>
                                            <span style={{ color: '#64748b' }}>{time}</span>
                                        </div>
                                        <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => {
                                            setSelectedApp(app);
                                            setSelectedParam(param);
                                            setSelectedTimePoint(time);
                                        }}>Edit</button>
                                    </div>
                                ))
                            ))
                        ))}
                    </div>
                )}
            </div>

            <div className="form-section-title">4.2 NEW OBSERVATION ENTRY</div>
            <div className={`form-section ${isExcelMode ? 'excel-mode' : ''}`}>
                <div className="form-row two-col">
                    <AutocompleteInput
                        id="obsApp"
                        label="Which Application?"
                        placeholder="Select..."
                        options={apps}
                        value={selectedApp}
                        onChange={setSelectedApp}
                    />
                    <AutocompleteInput
                        id="obsCategory"
                        label="Category"
                        placeholder="Select..."
                        options={categories}
                        value={selectedCategory}
                        onChange={(val) => {
                            setSelectedCategory(val);
                            setSelectedSubCategory('');
                            setSelectedParam('');
                        }}
                    />
                </div>
                <div className="form-row three-col" style={{ marginTop: '1rem' }}>
                    <AutocompleteInput
                        id="obsSubCategory"
                        label="Sub-Category"
                        placeholder="Select..."
                        options={subCategories}
                        value={selectedSubCategory}
                        onChange={(val) => {
                            setSelectedSubCategory(val);
                            setSelectedParam('');
                        }}
                        disabled={!selectedCategory}
                    />
                    <AutocompleteInput
                        id="obsParam"
                        label="Parameter"
                        placeholder="Select..."
                        options={parameters}
                        value={selectedParam}
                        onChange={setSelectedParam}
                        disabled={!selectedSubCategory}
                    />
                    <AutocompleteInput
                        id="obsTime"
                        label="Time Point"
                        placeholder="Select..."
                        options={TIME_POINTS}
                        value={selectedTimePoint}
                        onChange={setSelectedTimePoint}
                    />
                </div>

                {selectedApp && selectedParam && selectedTimePoint && (
                    <div className="observation-table-container" style={{ marginTop: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h4 style={{ fontSize: '1rem', fontWeight: '600', margin: 0 }}>
                                Data for {selectedParam} ({selectedTimePoint})
                            </h4>
                            <button 
                                type="button"
                                onClick={() => setShowSpreadsheet(true)}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '8px 16px',
                                    background: 'linear-gradient(135deg, #065f46, #047857)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    fontSize: '0.8125rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    boxShadow: '0 2px 8px rgba(4, 120, 87, 0.3)',
                                    transition: 'all 0.2s',
                                    fontFamily: 'inherit'
                                }}
                            >
                                <svg style={{ width: '1rem', height: '1rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                                Open in Spreadsheet
                            </button>
                        </div>
                        <table className="treatment-table" style={{ fontSize: '0.875rem' }}>
                            <thead>
                                <tr>
                                    <th rowSpan={2} style={{ width: '50px' }}>No.</th>
                                    <th colSpan={2}>R1</th>
                                    <th colSpan={2}>R2</th>
                                    <th colSpan={2}>R3</th>
                                    <th rowSpan={2} style={{ width: '80px' }}>Avg</th>
                                    <th rowSpan={2} style={{ width: '80px' }}>SD</th>
                                    <th rowSpan={2} style={{ width: '90px' }}>% Change</th>
                                </tr>
                                <tr>
                                    <th>P1</th><th>P2</th>
                                    <th>P1</th><th>P2</th>
                                    <th>P1</th><th>P2</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentTableData.map((row, idx) => (
                                    <tr key={idx}>
                                        <td><strong>{row.no}</strong></td>
                                        <td><input type="number" className="table-input" value={row.r1.p1} onChange={(e) => handleValueChange(idx, 'r1', 'p1', e.target.value)} /></td>
                                        <td><input type="number" className="table-input" value={row.r1.p2} onChange={(e) => handleValueChange(idx, 'r1', 'p2', e.target.value)} /></td>
                                        <td><input type="number" className="table-input" value={row.r2.p1} onChange={(e) => handleValueChange(idx, 'r2', 'p1', e.target.value)} /></td>
                                        <td><input type="number" className="table-input" value={row.r2.p2} onChange={(e) => handleValueChange(idx, 'r2', 'p2', e.target.value)} /></td>
                                        <td><input type="number" className="table-input" value={row.r3.p1} onChange={(e) => handleValueChange(idx, 'r3', 'p1', e.target.value)} /></td>
                                        <td><input type="number" className="table-input" value={row.r3.p2} onChange={(e) => handleValueChange(idx, 'r3', 'p2', e.target.value)} /></td>
                                        <td style={{ fontWeight: '700', color: '#2a9d8f' }}>{row.avg}</td>
                                        <td style={{ color: '#64748b' }}>{row.sd || '0.00'}</td>
                                        <td style={{ 
                                            fontWeight: '700', 
                                            color: parseFloat(row.percentChange) > 0 ? '#2a9d8f' : (parseFloat(row.percentChange) < 0 ? '#e76f51' : '#64748b')
                                        }}>
                                            {row.percentChange}%
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                            <button type="button" className="btn btn-primary" onClick={saveObservation}>Save Observation Entry</button>
                        </div>
                    </div>
                )}
            </div>

            {/* Spreadsheet Popup */}
            <SpreadsheetPopup
                isOpen={showSpreadsheet}
                onClose={() => setShowSpreadsheet(false)}
                onSave={(data) => {
                    setCurrentTableData(data);
                    setShowSpreadsheet(false);
                }}
                treatments={treatments}
                currentData={currentTableData}
                parameterName={selectedParam}
                timePoint={selectedTimePoint}
                applicationName={selectedApp}
            />

            <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={onBack}>← Back</button>
                <button type="button" className="btn btn-primary" onClick={onNext}>Next: Final Review →</button>
            </div>
        </div>
    );
};
