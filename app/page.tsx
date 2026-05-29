'use client';

import React, { useState } from 'react';
import { SidebarStepper } from '@/components/SidebarStepper';
import { useForm } from '@/hooks/useForm';
import { awsApiService } from '@/lib/services/aws-api-service';
import { generateEmployeeId } from '@/lib/utils';
import { useAuth, Role } from '@/context/auth-context';
import { LoginPage } from '@/components/LoginPage';
import { Dashboard } from '@/components/Dashboard';
import { TAManager } from '@/components/TAManager';

import { Section1IdentityLocation } from '@/components/consolidated-steps/Section1IdentityLocation';
import { Section2TrialSetup } from '@/components/consolidated-steps/Section2TrialSetup';
import { Section3ExecutionData } from '@/components/consolidated-steps/Section3ExecutionData';
import { Section4Observations } from '@/components/consolidated-steps/Section4Observations';
import { Section5Review } from '@/components/consolidated-steps/Section5Review';

const CONSOLIDATED_STEPS = [
    { number: 1, label: 'Identity & Location' },
    { number: 2, label: 'Trial Configuration' },
    { number: 3, label: 'Execution Data' },
    { number: 4, label: 'Observations' },
    { number: 5, label: 'Review & Submit' }
];

export default function Home() {
    const { isAuthenticated, user, logout, canUpload, canReview, canManageRoles, setRole } = useAuth();
    const { 
        currentStep, 
        formData, 
        updateFormData, 
        loadFormData,
        nextStep, 
        prevStep, 
        completedSteps,
        isLoaded
    } = useForm(5);

    const [isSubmitting, setIsSubmitting] = useState(false);

    React.useEffect(() => {
        if (isLoaded && isAuthenticated && user && user.role === 'TA') {
            const hasEmployeeDetails = formData.employee && formData.employee.employeeCode === user.id;
            if (!hasEmployeeDetails) {
                updateFormData('employee', {
                    zone: user.zone || '',
                    district: user.district || '',
                    hq: user.hq || '',
                    name: user.name,
                    designation: 'TA',
                    employeeCode: user.id,
                    doj: user.doj || '',
                    reportingToName: user.reportingToName || '',
                    reportingToDesignation: user.reportingToDesignation || '',
                    customId: generateEmployeeId(user.name, user.zone || 'West', 'TA')
                });
            }
        }
    }, [isLoaded, isAuthenticated, user, formData.employee, updateFormData]);
    const [view, setView] = useState<'FORM' | 'DASHBOARD' | 'TA_MANAGER'>('FORM');
    const [isExcelMode, setIsExcelMode] = useState(false);

    if (!isAuthenticated) {
        return <LoginPage />;
    }

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            const result = await awsApiService.submitRecord(formData);
            alert(result.queued ? 'Record saved locally (Offline)' : 'Record submitted successfully!');
            // Clear persistence before reload
            localStorage.removeItem('tb_upload_form_data');
            window.location.reload();
        } catch (error) {
            console.error('Submission error:', error);
            alert('Error submitting record. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="app-layout">
            <aside className="sidebar-stepper">
                <div className="sidebar-logo">
                    <span className="logo-text">Trishul Biotech</span>
                </div>
                
                <div className="sidebar-profile">
                    <div className="sidebar-profile-label">Signed in as</div>
                    <div className="sidebar-profile-name">{user?.name}</div>
                    <div className="sidebar-profile-role">{user?.role}</div>
                </div>


                <nav style={{ flex: 1 }}>
                    <div className="sidebar-title">Navigation</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '1.5rem' }}>
                        {canUpload && (
                            <button 
                                className={`sidebar-nav-btn ${view === 'FORM' ? 'active' : 'inactive'}`}
                                onClick={() => setView('FORM')}
                            >
                                <svg style={{ width: '1.125rem', height: '1.125rem', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                New Trial Upload
                            </button>
                        )}
                        {canReview && (
                            <button 
                                className={`sidebar-nav-btn ${view === 'DASHBOARD' ? 'active' : 'inactive'}`}
                                onClick={() => setView('DASHBOARD')}
                            >
                                <svg style={{ width: '1.125rem', height: '1.125rem', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                                Review Dashboard
                            </button>
                        )}
                        {user?.role === 'ADMIN' && (
                            <button 
                                className={`sidebar-nav-btn ${view === 'TA_MANAGER' ? 'active' : 'inactive'}`}
                                onClick={() => setView('TA_MANAGER')}
                            >
                                <svg style={{ width: '1.125rem', height: '1.125rem', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                Manage Employees
                            </button>
                        )}
                    </div>

                    {view === 'FORM' && canUpload && (
                        <>
                            <div className="sidebar-title">Progress</div>
                            <SidebarStepper 
                                steps={CONSOLIDATED_STEPS} 
                                currentStep={currentStep} 
                                completedSteps={completedSteps} 
                            />
                        </>
                    )}
                </nav>

                <div className="sidebar-footer">
                    {canManageRoles && (
                        <div className="role-switcher" style={{ marginBottom: '1rem' }}>
                            <label>Simulate Role</label>
                            <select 
                                value={user?.role}
                                onChange={(e) => setRole(e.target.value as Role)}
                            >
                                <option value="TA">TA View</option>
                                <option value="MDO">MDO View</option>
                                <option value="RF">RF View</option>
                                <option value="ZONAL_HEAD">Zonal Head</option>
                                <option value="ADMIN">Admin View</option>
                            </select>
                        </div>
                    )}
                    <button className="btn-logout" onClick={logout}>
                        <svg style={{ width: '1rem', height: '1rem', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Sign Out
                    </button>
                </div>
            </aside>
            
            <section className="main-content">
                <div className="content-container">
                    {view === 'DASHBOARD' ? (
                        <Dashboard onEdit={(record) => {
                            loadFormData(record);
                            setView('FORM');
                        }} />
                    ) : view === 'TA_MANAGER' ? (
                        <TAManager />
                    ) : (
                        <>
                            {currentStep === 1 && (
                                <Section1IdentityLocation 
                                    formData={formData} 
                                    onUpdate={updateFormData} 
                                    onNext={nextStep} 
                                />
                            )}
                            {currentStep === 2 && (
                                <Section2TrialSetup 
                                    formData={formData} 
                                    onUpdate={updateFormData} 
                                    onNext={nextStep} 
                                    onBack={prevStep}
                                />
                            )}
                             {currentStep === 3 && (
                                <Section3ExecutionData 
                                    formData={formData} 
                                    onUpdate={updateFormData} 
                                    onNext={nextStep} 
                                    onBack={prevStep}
                                    isExcelMode={isExcelMode}
                                />
                            )}
                            {currentStep === 4 && (
                                <Section4Observations 
                                    formData={formData} 
                                    onUpdate={updateFormData} 
                                    onNext={nextStep} 
                                    onBack={prevStep}
                                    isExcelMode={isExcelMode}
                                />
                            )}
                            {currentStep === 5 && (
                                <Section5Review 
                                    formData={formData} 
                                    onSubmit={handleSubmit}
                                    onBack={prevStep}
                                    isSubmitting={isSubmitting}
                                />
                            )}
                        </>
                    )}
                </div>
            </section>
        </main>
    );
}
