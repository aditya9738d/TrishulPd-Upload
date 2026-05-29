'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

import { generateEmployeeId } from '@/lib/utils';
import { getEmployees } from '@/lib/services/employee-service';

export type Role = 'TA' | 'MDO' | 'RF' | 'ZONAL_HEAD' | 'ADMIN';

interface User {
    id: string;
    name: string;
    role: Role;
    email: string;
    zone?: string;
    district?: string;
    hq?: string;
    doj?: string;
    reportingToName?: string;
    reportingToDesignation?: string;
}

interface AuthContextType {
    user: User | null;
    login: (emailOrCode: string, role: Role) => boolean;
    logout: () => void;
    isAuthenticated: boolean;
    canUpload: boolean;
    canEdit: boolean;
    canReview: boolean;
    canManageRoles: boolean;
    setRole: (role: Role) => void; // For Zonal Head role switching
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const savedUser = localStorage.getItem('trishul_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = (emailOrCode: string, role: Role): boolean => {
        const inputRaw = emailOrCode.trim();
        const inputUpper = inputRaw.toUpperCase();
        
        // Strip all non-alphanumeric for code comparison
        const inputCodeClean = inputUpper.replace(/[^A-Z0-9]/g, '');
        const inputLower = inputRaw.toLowerCase();
        
        // For email prefix matching
        const inputPrefix = inputRaw.split('@')[0].trim().toLowerCase().replace(/[^a-z0-9]/g, '');
        const displayName = inputRaw.split('@')[0].trim();
        const displayNameCapitalized = displayName.charAt(0).toUpperCase() + displayName.slice(1);
        
        // Get all employees from the directory (localStorage)
        const employees = getEmployees();
        
        console.log('[Login] Attempting login with:', inputRaw, 'role:', role, 'employees count:', employees.length);
        console.log('[Login] All employee codes:', employees.map(e => e.employeeCode));
        console.log('[Login] Looking for inputCodeClean:', inputCodeClean);
        
        // --- PASS 1: Exact match by employee code or email (no designation filter) ---
        let matchedEmployee = employees.find(emp => {
            if (!emp) return false;
            
            // Match by employee code
            if (emp.employeeCode) {
                const empCodeClean = emp.employeeCode.toUpperCase().replace(/[^A-Z0-9]/g, '');
                if (empCodeClean === inputCodeClean) {
                    console.log('[Login] Matched by employee code:', emp.employeeCode, emp.name);
                    return true;
                }
            }
            
            // Match by email (exact)
            if (emp.email) {
                if (emp.email.toLowerCase() === inputLower) {
                    console.log('[Login] Matched by email:', emp.email, emp.name);
                    return true;
                }
            }
            
            return false;
        });
        
        // --- PASS 2: Fuzzy match by name (with designation awareness) ---
        if (!matchedEmployee && inputPrefix.length >= 2) {
            matchedEmployee = employees.find(emp => {
                if (!emp || !emp.name) return false;
                
                const cleanEmpName = emp.name.toLowerCase().replace(/[^a-z0-9]/g, '');
                const nameMatch = cleanEmpName.includes(inputPrefix) || inputPrefix.includes(cleanEmpName);
                
                if (nameMatch) {
                    console.log('[Login] Matched by name:', emp.name, 'designation:', emp.designation);
                }
                return nameMatch;
            });
        }

        console.log('[Login] Match result:', matchedEmployee ? `Found: ${matchedEmployee.name} (${matchedEmployee.employeeCode})` : 'No match');

        // Block login if trying to log in as a TA and no matching profile is found
        if (role === 'TA' && !matchedEmployee) {
            return false;
        }

        const newUser: User = matchedEmployee ? {
            id: matchedEmployee.employeeCode,
            name: matchedEmployee.name,
            role: role,
            email: matchedEmployee.email || (emailOrCode.includes('@') ? emailOrCode : `${matchedEmployee.name.toLowerCase().replace(/\s+/g, '')}@trishulbiotech.com`),
            zone: matchedEmployee.zone,
            district: matchedEmployee.district,
            hq: matchedEmployee.hq,
            doj: matchedEmployee.doj,
            reportingToName: matchedEmployee.reportingToName,
            reportingToDesignation: matchedEmployee.reportingToDesignation
        } : {
            id: generateEmployeeId(displayNameCapitalized, 'West', role),
            name: displayNameCapitalized,
            role: role,
            email: emailOrCode.includes('@') ? emailOrCode : `${displayNameCapitalized.toLowerCase()}@trishulbiotech.com`,
            zone: 'West' // Default fallback
        };

        setUser(newUser);
        localStorage.setItem('trishul_user', JSON.stringify(newUser));
        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('trishul_user');
    };

    const setRole = (role: Role) => {
        if (user && (user.role === 'ZONAL_HEAD' || user.role === 'ADMIN')) {
            const updatedUser = { ...user, role };
            setUser(updatedUser);
            localStorage.setItem('trishul_user', JSON.stringify(updatedUser));
        }
    };

    const value = {
        user,
        login,
        logout,
        isAuthenticated: !!user,
        canUpload: user?.role === 'TA' || user?.role === 'ADMIN',
        canEdit: user?.role === 'MDO' || user?.role === 'ADMIN',
        canReview: user?.role === 'RF' || user?.role === 'ZONAL_HEAD' || user?.role === 'ADMIN',
        canManageRoles: user?.role === 'ZONAL_HEAD' || user?.role === 'ADMIN',
        setRole
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
