import React, { useState, useEffect, useMemo } from 'react';
import { AutocompleteInput } from '../AutocompleteInput';
import { ZONE_OPTIONS, DESIGNATION_OPTIONS, LOCATION_DATA, VILLAGE_DATA } from '@/lib/constants';
import { getEmployees } from '@/lib/services/employee-service';
import { generateEmployeeId } from '@/lib/utils';

interface Section1Props {
    formData: any;
    onUpdate: (section: any, data: any) => void;
    onNext: () => void;
}

export const Section1IdentityLocation: React.FC<Section1Props> = ({ formData, onUpdate, onNext }) => {
    const employee = formData.employee || {};
    const location = formData.location || {};
    const farmer = formData.farmer || {};

    const [search, setSearch] = useState('');
    const [employees, setEmployees] = useState<any[]>([]);

    useEffect(() => {
        setEmployees(getEmployees());
    }, []);

    // Sync search input with the assigned employee
    useEffect(() => {
        if (employee.employeeCode && employee.name) {
            setSearch(`${employee.employeeCode} - ${employee.name}`);
        } else {
            setSearch('');
        }
    }, [employee.employeeCode, employee.name]);

    const employeeOptions = useMemo(() => employees.map(emp => `${emp.employeeCode} - ${emp.name}`), [employees]);

    // Location States
    const states = useMemo(() => Object.keys(LOCATION_DATA), []);
    const [districts, setDistricts] = useState<string[]>([]);
    const [talukas, setTalukas] = useState<string[]>([]);
    const [villages, setVillages] = useState<string[]>([]);

    useEffect(() => {
        if (location.state && LOCATION_DATA[location.state]) {
            setDistricts(Object.keys(LOCATION_DATA[location.state]));
        } else {
            setDistricts([]);
        }
    }, [location.state]);

    useEffect(() => {
        if (location.state && location.district && LOCATION_DATA[location.state] && LOCATION_DATA[location.state][location.district]) {
            setTalukas(LOCATION_DATA[location.state][location.district]);
        } else {
            setTalukas([]);
        }
    }, [location.state, location.district]);

    useEffect(() => {
        if (location.taluka && VILLAGE_DATA[location.taluka]) {
            setVillages(VILLAGE_DATA[location.taluka]);
        } else {
            setVillages([]);
        }
    }, [location.taluka]);

    const handleEmployeeSelect = (val: string) => {
        const code = val.split(' - ')[0];
        const emp = employees.find(e => e.employeeCode === code);
        if (emp) {
            onUpdate('employee', {
                ...emp,
                customId: generateEmployeeId(emp.name, emp.zone, emp.designation)
            });
        }
    };

    const captureLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                onUpdate('location', {
                    ...location,
                    latitude: position.coords.latitude.toFixed(6),
                    longitude: position.coords.longitude.toFixed(6)
                });
            });
        }
    };

    return (
        <div className="step active">
            <div className="form-section-title">1.1 EMPLOYEE & IDENTITY</div>
            <div className="form-section">
                <AutocompleteInput
                    id="employeeSearch"
                    label="Search/Assign Employee"
                    placeholder="Type Employee ID or Name..."
                    options={employeeOptions}
                    value={search}
                    onChange={setSearch}
                    onSelect={handleEmployeeSelect}
                    hint="Admins/TAs can assign data to other employees here."
                />
                
                {employee.name && (
                    <div style={{ marginTop: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Reporting To:</span>
                                <div style={{ fontWeight: '600' }}>{employee.reportingToName || 'N/A'} {employee.reportingToDesignation ? `(${employee.reportingToDesignation})` : ''}</div>
                            </div>
                            <div>
                                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Unique ID:</span>
                                <div style={{ fontWeight: '600', color: '#2a9d8f' }}>{employee.customId || 'Generating...'}</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="form-section-title">1.2 FARMER INFORMATION</div>
            <div className="form-section">
                <div className="form-row two-col">
                    <div className="form-group">
                        <label className="form-label">Farmer Name</label>
                        <input 
                            type="text" 
                            className="form-input" 
                            value={farmer.name || ''} 
                            onChange={(e) => onUpdate('farmer', { ...farmer, name: e.target.value })}
                            placeholder="Enter farmer name"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Mobile No.</label>
                        <input 
                            type="tel" 
                            className="form-input" 
                            value={farmer.mobile || ''} 
                            onChange={(e) => onUpdate('farmer', { ...farmer, mobile: e.target.value })}
                            placeholder="Enter mobile number"
                        />
                    </div>
                </div>
            </div>

            <div className="form-section-title">1.3 FIELD LOCATION</div>
            <div className="form-section">
                <div className="form-row two-col">
                    <AutocompleteInput
                        id="state"
                        label="State"
                        placeholder="Select state..."
                        options={states}
                        value={location.state || ''}
                        onChange={(val) => onUpdate('location', { ...location, state: val, district: '', taluka: '', village: '' })}
                    />
                    <AutocompleteInput
                        id="district"
                        label="District"
                        placeholder="Select district..."
                        options={districts}
                        value={location.district || ''}
                        onChange={(val) => onUpdate('location', { ...location, district: val, taluka: '', village: '' })}
                        disabled={!location.state}
                    />
                </div>
                <div className="form-row two-col">
                    <AutocompleteInput
                        id="taluka"
                        label="Taluka"
                        placeholder="Select taluka..."
                        options={talukas}
                        value={location.taluka || ''}
                        onChange={(val) => onUpdate('location', { ...location, taluka: val, village: '' })}
                        disabled={!location.district}
                    />
                    <AutocompleteInput
                        id="village"
                        label="City / Village"
                        placeholder="Select village..."
                        options={villages}
                        value={location.village || ''}
                        onChange={(val) => onUpdate('location', { ...location, village: val })}
                        disabled={!location.taluka}
                    />
                </div>
                <div className="form-group" style={{ marginTop: '1rem' }}>
                    <div className="map-placeholder" onClick={captureLocation} style={{ cursor: 'pointer', height: '120px' }}>
                        <div className="map-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg style={{ width: '2.5rem', height: '2.5rem', color: 'var(--primary)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <div style={{ fontSize: '0.875rem', fontWeight: '600' }}>
                            {location.latitude ? `${location.latitude}, ${location.longitude}` : 'Capture Trial Coordinates'}
                        </div>
                    </div>
                </div>
            </div>

            <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-primary" onClick={onNext}>Next: Trial Configuration →</button>
            </div>
        </div>
    );
};
