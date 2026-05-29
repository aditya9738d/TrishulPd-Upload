'use client';

import React, { useState, useEffect } from 'react';
import { getEmployees, addTA, deleteEmployee, generateEmployeeCode, Employee } from '@/lib/services/employee-service';
import { DESIGNATION_OPTIONS } from '@/lib/constants';

export const TAManager = () => {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [zoneFilter, setZoneFilter] = useState('All');
    const [designationFilter, setDesignationFilter] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

    // Form states
    const [name, setName] = useState('');
    const [employeeCode, setEmployeeCode] = useState('');
    const [designation, setDesignation] = useState('TA');
    const [zone, setZone] = useState('West');
    const [district, setDistrict] = useState('');
    const [hq, setHq] = useState('');
    const [doj, setDoj] = useState('');
    const [reportingToName, setReportingToName] = useState('');
    const [reportingToDesignation, setReportingToDesignation] = useState('PDM');
    const [email, setEmail] = useState('');
    const [isEmailEdited, setIsEmailEdited] = useState(false);

    // Error states
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Collect all registered employee names and reporting manager names for the dropdown
    const managerOptions = React.useMemo(() => {
        const names = new Set<string>();
        employees.forEach(emp => {
            if (emp.name) names.add(emp.name.trim());
        });
        employees.forEach(emp => {
            if (emp.reportingToName) names.add(emp.reportingToName.trim());
        });
        return Array.from(names).sort();
    }, [employees]);

    useEffect(() => {
        setEmployees(getEmployees());
    }, []);

    // Live auto-generation of Employee Code and suggested Email ID (only when adding a new Employee)
    useEffect(() => {
        if (!isModalOpen || editingEmployee) return;

        if (name.trim()) {
            const generated = generateEmployeeCode(name, zone, district, hq, designation, doj);
            setEmployeeCode(generated);
            
            if (!isEmailEdited) {
                const cleanName = name.trim().toLowerCase().replace(/[^a-z\s]/g, '');
                const parts = cleanName.split(/\s+/).filter(Boolean);
                if (parts.length >= 2) {
                    setEmail(`${parts[0]}${parts[parts.length - 1]}@trishulbiotech.com`);
                } else if (parts.length === 1) {
                    setEmail(`${parts[0]}@trishulbiotech.com`);
                }
            }
        } else {
            setEmployeeCode('');
            if (!isEmailEdited) {
                setEmail('');
            }
        }
    }, [name, zone, district, hq, designation, doj, isModalOpen, editingEmployee, isEmailEdited]);

    const handleOpenModal = () => {
        setEditingEmployee(null);
        setName('');
        setEmployeeCode('');
        setDesignation('TA');
        setZone('West');
        setDistrict('');
        setHq('');
        setDoj('');
        setReportingToName('');
        setReportingToDesignation('PDM');
        setEmail('');
        setIsEmailEdited(false);
        setErrors({});
        setIsModalOpen(true);
    };

    const handleEditEmployee = (emp: Employee) => {
        setEditingEmployee(emp);
        setName(emp.name);
        setEmployeeCode(emp.employeeCode);
        setDesignation(emp.designation || 'TA');
        setZone(emp.zone);
        setDistrict(emp.district);
        setHq(emp.hq);
        setEmail(emp.email || '');
        setIsEmailEdited(true);
        
        // Convert DOJ from DD/MM/YYYY to YYYY-MM-DD for date input
        if (emp.doj) {
            const parts = emp.doj.split('/');
            if (parts.length === 3) {
                setDoj(`${parts[2]}-${parts[1]}-${parts[0]}`);
            } else {
                setDoj('');
            }
        } else {
            setDoj('');
        }
        
        setReportingToName(emp.reportingToName);
        setReportingToDesignation(emp.reportingToDesignation);
        setErrors({});
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleDeleteEmployee = () => {
        if (!editingEmployee) return;
        if (window.confirm(`Are you sure you want to delete the employee profile for "${editingEmployee.name}"? This action cannot be undone.`)) {
            deleteEmployee(editingEmployee.employeeCode);
            setEmployees(getEmployees());
            setIsModalOpen(false);
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        if (!name.trim()) newErrors.name = 'Name is required';
        if (!district.trim()) newErrors.district = 'District is required';
        if (!hq.trim()) newErrors.hq = 'HQ is required';
        if (!doj) newErrors.doj = 'Date of joining is required';
        if (!reportingToName.trim()) newErrors.reportingToName = 'Reporting manager name is required';
        
        if (!email.trim()) {
            newErrors.email = 'Email ID is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Invalid email format';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        // Convert YYYY-MM-DD from input to DD/MM/YYYY
        let formattedDoj = doj;
        if (doj && doj.includes('-')) {
            const [year, month, day] = doj.split('-');
            formattedDoj = `${day}/${month}/${year}`;
        }

        const updatedEmployee = {
            name: name.trim(),
            employeeCode: employeeCode.trim().toUpperCase(),
            designation,
            zone,
            district: district.trim().toUpperCase(),
            hq: hq.trim().toUpperCase(),
            doj: formattedDoj,
            reportingToName: reportingToName.trim(),
            reportingToDesignation,
            email: email.trim().toLowerCase()
        };

        addTA(updatedEmployee);
        setEmployees(getEmployees());
        setIsModalOpen(false);
    };

    // Filter employees based on search term, designation, and zone
    const filteredEmployees = employees.filter(emp => {
        const matchesSearch = 
            emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.employeeCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (emp.designation || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (emp.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.hq.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.district.toLowerCase().includes(searchTerm.toLowerCase());
            
        const matchesZone = zoneFilter === 'All' || emp.zone === zoneFilter;
        const matchesDesignation = designationFilter === 'All' || emp.designation === designationFilter;

        return matchesSearch && matchesZone && matchesDesignation;
    });

    const getInitials = (fullName: string) => {
        return fullName
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    };

    const getZoneClass = (empZone: string) => {
        const z = empZone.toLowerCase();
        if (z === 'north') return 'zone-north';
        if (z === 'south') return 'zone-south';
        if (z === 'west') return 'zone-west';
        if (z === 'east') return 'zone-east';
        return '';
    };

    return (
        <div className="ta-manager-container">
            {/* Header section */}
            <div className="ta-header-card">
                <div className="ta-title-group">
                    <h1 className="ta-title" style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                        <svg style={{ width: '1.75rem', height: '1.75rem', color: 'var(--primary)', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Employee Directory
                        <span className="ta-count-badge">{employees.length} Employees Total</span>
                    </h1>
                    <p className="ta-subtitle">Manage employee profiles and assignments in the system.</p>
                </div>
                <button className="btn btn-primary" onClick={handleOpenModal} style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    <svg style={{ width: '1rem', height: '1rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    Add New Employee
                </button>
            </div>

            {/* Filter and search bar */}
            <div className="ta-search-section" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <div className="ta-search-wrapper" style={{ flex: 1, minWidth: '240px' }}>
                    <svg className="ta-search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ width: '0.95rem', height: '0.95rem' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input 
                        type="text" 
                        placeholder="Search employees by name, code, email, designation, district, hq..." 
                        className="ta-search-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select 
                    className="ta-select-filter"
                    value={zoneFilter}
                    onChange={(e) => setZoneFilter(e.target.value)}
                >
                    <option value="All">All Zones</option>
                    <option value="West">West</option>
                    <option value="North">North</option>
                    <option value="South">South</option>
                    <option value="East">East</option>
                </select>
                <select 
                    className="ta-select-filter"
                    value={designationFilter}
                    onChange={(e) => setDesignationFilter(e.target.value)}
                >
                    <option value="All">All Designations</option>
                    {DESIGNATION_OPTIONS.map(d => (
                        <option key={d} value={d}>{d}</option>
                    ))}
                </select>
            </div>

            {/* Employee Cards Grid */}
            {filteredEmployees.length > 0 ? (
                <div className="ta-grid">
                    {filteredEmployees.map((emp) => (
                        <div className="ta-card" key={emp.employeeCode}>
                            <div className="ta-card-header">
                                <div className={`ta-avatar ${getZoneClass(emp.zone)}`}>
                                    {getInitials(emp.name)}
                                </div>
                                <div className="ta-identity" style={{ flex: 1 }}>
                                    <div className="ta-name" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        {emp.name}
                                        <span style={{
                                            fontSize: '0.65rem',
                                            fontWeight: 'bold',
                                            padding: '0.125rem 0.375rem',
                                            borderRadius: '4px',
                                            background: '#e2e8f0',
                                            color: '#475569'
                                        }}>{emp.designation || 'TA'}</span>
                                    </div>
                                    <div className="ta-code">{emp.employeeCode}</div>
                                    {emp.email && (
                                        <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.125rem', wordBreak: 'break-all' }}>
                                            📧 {emp.email}
                                        </div>
                                    )}
                                </div>
                                <button 
                                    className="btn btn-secondary" 
                                    style={{ padding: '0.375rem 0.625rem', fontSize: '0.75rem', gap: '0.25rem', display: 'flex', alignItems: 'center' }}
                                    onClick={() => handleEditEmployee(emp)}
                                    title="Edit Employee Details"
                                >
                                    <svg style={{ width: '0.875rem', height: '0.875rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                    </svg>
                                    Edit
                                </button>
                            </div>
                            
                            <div className="ta-card-body">
                                <div className="ta-info-item">
                                    <span className="ta-info-label">Zone</span>
                                    <span className="ta-info-value">{emp.zone}</span>
                                </div>
                                <div className="ta-info-item">
                                    <span className="ta-info-label">District</span>
                                    <span className="ta-info-value">{emp.district}</span>
                                </div>
                                <div className="ta-info-item">
                                    <span className="ta-info-label">HQ</span>
                                    <span className="ta-info-value">{emp.hq}</span>
                                </div>
                                <div className="ta-info-item">
                                    <span className="ta-info-label">DOJ</span>
                                    <span className="ta-info-value">{emp.doj}</span>
                                </div>
                            </div>

                            <div className="ta-card-footer">
                                <span>Reporting to:</span>
                                <span className="ta-manager-reporting">
                                    {emp.reportingToName} ({emp.reportingToDesignation})
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div style={{
                    background: 'var(--bg-card)',
                    border: '1.5px dashed var(--slate-300)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '3rem',
                    textAlign: 'center',
                    color: 'var(--slate-500)',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <svg style={{ width: '3rem', height: '3rem', color: 'var(--slate-400)', marginBottom: '1rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <h3 style={{ fontWeight: '600', marginBottom: '0.25rem', color: 'var(--slate-700)' }}>No Employees Found</h3>
                    <p style={{ fontSize: '0.875rem' }}>Try adjusting your search terms or filters.</p>
                </div>
            )}

            {/* Add/Edit Employee Modal */}
            {isModalOpen && (
                <div className="ta-modal-overlay">
                    <div className="ta-modal-wrapper">
                        <div className="ta-modal-header">
                            <h2 className="ta-modal-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                {editingEmployee ? (
                                    <>
                                        <svg style={{ width: '1.25rem', height: '1.25rem', color: 'var(--primary)', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                        </svg>
                                        Edit Employee Details
                                    </>
                                ) : (
                                    <>
                                        <svg style={{ width: '1.25rem', height: '1.25rem', color: 'var(--primary)', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                        </svg>
                                        Add New Employee
                                    </>
                                )}
                            </h2>
                            <button className="ta-modal-close-btn" type="button" onClick={handleCloseModal}>&times;</button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="ta-modal-body">
                                {/* Row 1: Name and Designation */}
                                <div className="form-row two-col">
                                    <div className="form-group">
                                        <label className="form-label">Full Name</label>
                                        <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="e.g. John Doe"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                        {errors.name && <div className="form-error">{errors.name}</div>}
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Designation</label>
                                        <select 
                                            className="form-input"
                                            value={designation}
                                            onChange={(e) => setDesignation(e.target.value)}
                                        >
                                            {DESIGNATION_OPTIONS.map(d => (
                                                <option key={d} value={d}>{d}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Row 2: Employee Code and Email ID */}
                                <div className="form-row two-col">
                                    <div className="form-group">
                                        <label className="form-label">Employee Code</label>
                                        <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder={editingEmployee ? "" : "Auto-generated as you type..."}
                                            value={employeeCode}
                                            readOnly
                                            style={{ backgroundColor: 'var(--slate-100)', cursor: 'not-allowed', fontWeight: 'bold' }}
                                        />
                                        <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)', marginTop: '0.25rem' }}>
                                            {editingEmployee ? "Employee code cannot be changed." : "Generated from designation, name, zone, location, and DOJ."}
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email ID</label>
                                        <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="e.g. johndoe@trishulbiotech.com"
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                setIsEmailEdited(true);
                                            }}
                                        />
                                        {errors.email && <div className="form-error">{errors.email}</div>}
                                    </div>
                                </div>

                                {/* Row 3: Zone and Date of Joining */}
                                <div className="form-row two-col">
                                    <div className="form-group">
                                        <label className="form-label">Zone</label>
                                        <select 
                                            className="form-input"
                                            value={zone}
                                            onChange={(e) => setZone(e.target.value)}
                                        >
                                            <option value="West">West</option>
                                            <option value="North">North</option>
                                            <option value="South">South</option>
                                            <option value="East">East</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Date of Joining</label>
                                        <input 
                                            type="date" 
                                            className="form-input" 
                                            value={doj}
                                            onChange={(e) => setDoj(e.target.value)}
                                        />
                                        {errors.doj && <div className="form-error">{errors.doj}</div>}
                                    </div>
                                </div>

                                {/* Row 4: District and Headquarters (HQ) */}
                                <div className="form-row two-col">
                                    <div className="form-group">
                                        <label className="form-label">District</label>
                                        <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="e.g. PUNE"
                                            value={district}
                                            onChange={(e) => setDistrict(e.target.value)}
                                        />
                                        {errors.district && <div className="form-error">{errors.district}</div>}
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Headquarters (HQ)</label>
                                        <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="e.g. PUNE"
                                            value={hq}
                                            onChange={(e) => setHq(e.target.value)}
                                        />
                                        {errors.hq && <div className="form-error">{errors.hq}</div>}
                                    </div>
                                </div>

                                {/* Section Header: Reporting Info */}
                                <div className="form-section-title" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
                                    Reporting To details
                                </div>

                                {/* Row 5: Manager Name & Manager Designation */}
                                <div className="form-row two-col">
                                    <div className="form-group">
                                        <label className="form-label">Manager Name</label>
                                        <select 
                                            className="form-input"
                                            value={reportingToName}
                                            onChange={(e) => {
                                                const selectedName = e.target.value;
                                                setReportingToName(selectedName);
                                                // Find if the selected manager exists in the list to auto-set designation
                                                const matched = employees.find(emp => emp.name === selectedName);
                                                if (matched) {
                                                    setReportingToDesignation(matched.designation);
                                                } else {
                                                    // Fallback check: look at what designation this manager had in existing records
                                                    const matchedExisting = employees.find(emp => emp.reportingToName === selectedName);
                                                    if (matchedExisting) {
                                                        setReportingToDesignation(matchedExisting.reportingToDesignation);
                                                    }
                                                }
                                            }}
                                        >
                                            <option value="">Select Manager...</option>
                                            {managerOptions.map(name => {
                                                const emp = employees.find(e => e.name === name);
                                                const desig = emp ? emp.designation : (employees.find(e => e.reportingToName === name)?.reportingToDesignation || '');
                                                return (
                                                    <option key={name} value={name}>
                                                        {name} {desig ? `(${desig})` : ''}
                                                    </option>
                                                );
                                            })}
                                        </select>
                                        {errors.reportingToName && <div className="form-error">{errors.reportingToName}</div>}
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Manager Designation</label>
                                        <select 
                                            className="form-input"
                                            value={reportingToDesignation}
                                            onChange={(e) => setReportingToDesignation(e.target.value)}
                                        >
                                            {DESIGNATION_OPTIONS.map(d => (
                                                <option key={d} value={d}>{d}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="ta-modal-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    {editingEmployee && (
                                        <button 
                                            type="button" 
                                            className="btn" 
                                            style={{ backgroundColor: '#ef4444', color: 'white', display: 'flex', alignItems: 'center', gap: '0.375rem' }}
                                            onClick={handleDeleteEmployee}
                                        >
                                            <svg style={{ width: '1rem', height: '1rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                            Delete Employee
                                        </button>
                                    )}
                                </div>
                                <div style={{ display: 'flex', gap: '0.75rem' }}>
                                    <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        {editingEmployee ? 'Save Changes' : 'Create Employee Profile'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
