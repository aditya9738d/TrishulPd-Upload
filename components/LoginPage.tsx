'use client';

import React, { useState } from 'react';
import { useAuth, Role } from '@/context/auth-context';

const ROLE_INFO: Record<Role, { label: string; desc: string; icon: React.ReactNode }> = {
    TA: { 
        label: 'Technical Assistant', 
        desc: 'Upload field trial data', 
        icon: (
            <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
        )
    },
    MDO: { 
        label: 'Market Development Officer', 
        desc: 'Edit uploaded data', 
        icon: (
            <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
        )
    },
    RF: { 
        label: 'Regional Field Officer', 
        desc: 'Review & approve trials', 
        icon: (
            <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    ZONAL_HEAD: { 
        label: 'Zonal Head', 
        desc: 'Manage zones & roles', 
        icon: (
            <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
        )
    },
    ADMIN: { 
        label: 'System Administrator', 
        desc: 'Full system access', 
        icon: (
            <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        )
    },
};

export const LoginPage = () => {
    const { login } = useAuth();
    const [emailOrCode, setEmailOrCode] = useState('');
    const [role, setRole] = useState<Role>('TA');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setTimeout(() => {
            const success = login(emailOrCode, role);
            setIsLoading(false);
            if (!success) {
                setError('No Technical Assistant profile matches this email or Employee Code. Please verify your details.');
            }
        }, 800);
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#0f172a',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Background grid pattern */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
                    linear-gradient(rgba(13,148,136,0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(13,148,136,0.03) 1px, transparent 1px)
                `,
                backgroundSize: '60px 60px',
            }} />

            {/* Glowing orbs */}
            <div style={{
                position: 'absolute',
                top: '-120px',
                right: '-80px',
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(13,148,136,0.15) 0%, transparent 70%)',
                filter: 'blur(40px)',
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-100px',
                left: '-60px',
                width: '350px',
                height: '350px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(8,145,178,0.12) 0%, transparent 70%)',
                filter: 'blur(40px)',
            }} />

            <div style={{
                position: 'relative',
                zIndex: 1,
                width: '100%',
                maxWidth: '420px',
                padding: '0 1.5rem',
            }}>
                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{
                        fontSize: '1.75rem',
                        fontWeight: 800,
                        background: 'linear-gradient(135deg, #5eead4, #2dd4bf, #14b8a6)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '0.5rem',
                        letterSpacing: '-0.03em',
                    }}>Trishul Biotech</div>
                    <div style={{
                        fontSize: '0.875rem',
                        color: '#64748b',
                        fontWeight: 500,
                    }}>Field Data Portal</div>
                </div>

                {/* Card */}
                <div style={{
                    background: 'rgba(30, 41, 59, 0.6)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderRadius: '20px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    padding: '2rem',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                }}>
                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div style={{
                                padding: '0.75rem 1rem',
                                borderRadius: '10px',
                                background: 'rgba(239, 68, 68, 0.1)',
                                border: '1px solid rgba(239, 68, 68, 0.25)',
                                color: '#fca5a5',
                                fontSize: '0.8125rem',
                                marginBottom: '1.25rem',
                                lineHeight: '1.4',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                            }}>
                                <svg style={{ width: '1.125rem', height: '1.125rem', flexShrink: 0, color: '#fca5a5' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                <span>{error}</span>
                            </div>
                        )}
                        {/* Email or Employee Code */}
                        <div style={{ marginBottom: '1.25rem' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                color: '#94a3b8',
                                marginBottom: '0.375rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                            }}>Work Email / Employee Code</label>
                            <input
                                type="text"
                                placeholder="name@trishulbiotech.com or TA-..."
                                value={emailOrCode}
                                onChange={(e) => setEmailOrCode(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '10px',
                                    border: '1.5px solid rgba(255,255,255,0.1)',
                                    background: 'rgba(255,255,255,0.04)',
                                    color: '#f1f5f9',
                                    fontSize: '0.875rem',
                                    fontFamily: 'inherit',
                                    transition: 'border-color 0.2s, box-shadow 0.2s',
                                    outline: 'none',
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#0d9488';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(13,148,136,0.15)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                        {/* Role Selection */}
                        <div style={{ marginBottom: '1.25rem' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                color: '#94a3b8',
                                marginBottom: '0.5rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                            }}>Select Role</label>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                                {(Object.entries(ROLE_INFO) as [Role, typeof ROLE_INFO[Role]][]).map(([key, info]) => (
                                    <button
                                        type="button"
                                        key={key}
                                        onClick={() => setRole(key)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.75rem',
                                            padding: '0.625rem 0.875rem',
                                            borderRadius: '10px',
                                            border: role === key
                                                ? '1.5px solid rgba(13,148,136,0.5)'
                                                : '1.5px solid rgba(255,255,255,0.06)',
                                            background: role === key
                                                ? 'rgba(13,148,136,0.12)'
                                                : 'transparent',
                                            cursor: 'pointer',
                                            textAlign: 'left',
                                            transition: 'all 0.2s',
                                            fontFamily: 'inherit',
                                        }}
                                    >
                                        <div style={{
                                            width: '2rem',
                                            height: '2rem',
                                            borderRadius: '8px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            background: role === key ? 'rgba(94, 234, 212, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                                            color: role === key ? '#5eead4' : '#94a3b8',
                                            transition: 'all 0.2s',
                                            flexShrink: 0,
                                        }}>
                                            {info.icon}
                                        </div>
                                        <div>
                                            <div style={{
                                                fontSize: '0.8125rem',
                                                fontWeight: 600,
                                                color: role === key ? '#5eead4' : '#e2e8f0',
                                            }}>{info.label}</div>
                                            <div style={{
                                                fontSize: '0.6875rem',
                                                color: '#64748b',
                                            }}>{info.desc}</div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Password */}
                        <div style={{ marginBottom: '1.75rem' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                color: '#94a3b8',
                                marginBottom: '0.375rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                            }}>Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                defaultValue="password123"
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '10px',
                                    border: '1.5px solid rgba(255,255,255,0.1)',
                                    background: 'rgba(255,255,255,0.04)',
                                    color: '#f1f5f9',
                                    fontSize: '0.875rem',
                                    fontFamily: 'inherit',
                                    outline: 'none',
                                }}
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            style={{
                                width: '100%',
                                padding: '0.875rem',
                                borderRadius: '10px',
                                border: 'none',
                                background: 'linear-gradient(135deg, #0d9488, #0891b2)',
                                color: 'white',
                                fontSize: '0.9375rem',
                                fontWeight: 700,
                                cursor: isLoading ? 'not-allowed' : 'pointer',
                                opacity: isLoading ? 0.6 : 1,
                                boxShadow: '0 4px 20px rgba(13,148,136,0.35)',
                                transition: 'all 0.25s',
                                fontFamily: 'inherit',
                            }}
                        >
                            {isLoading ? 'Signing in...' : 'Sign In →'}
                        </button>
                    </form>
                </div>

                {/* Footer */}
                <div style={{
                    textAlign: 'center',
                    marginTop: '1.5rem',
                    fontSize: '0.75rem',
                    color: '#475569',
                }}>
                    Secure access for authorized personnel only.
                </div>
            </div>
        </div>
    );
};
