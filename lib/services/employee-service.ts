import { EMPLOYEE_DATA } from '../constants';

export interface Employee {
    zone: string;
    district: string;
    hq: string;
    name: string;
    designation: string;
    employeeCode: string;
    doj: string;
    reportingToName: string;
    reportingToDesignation: string;
    email?: string;
}

const EMPLOYEES_KEY = 'tb_employees';

export function getEmployees(): Employee[] {
    if (typeof window === 'undefined') {
        return EMPLOYEE_DATA;
    }
    const saved = localStorage.getItem(EMPLOYEES_KEY);
    console.log(`[getEmployees] read from localStorage. saved exists: ${!!saved}, length: ${saved ? saved.length : 0}`);
    if (saved) {
        console.log(`[getEmployees] saved prefix: ${saved.substring(0, 150)}...`);
    }
    
    if (!saved) {
        console.log('[getEmployees] No saved data. Seeding with EMPLOYEE_DATA:', EMPLOYEE_DATA.length);
        const seedData = [...EMPLOYEE_DATA];
        localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(seedData));
        return seedData;
    }
    try {
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed) || parsed.length === 0) {
            console.warn('[getEmployees] Parsed data is not an array or is empty. Re-seeding:', parsed);
            const seedData = [...EMPLOYEE_DATA];
            localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(seedData));
            return seedData;
        }
        
        console.log(`[getEmployees] Parsed array of length: ${parsed.length}`);
        
        // Ensure all seed employees are present (merge missing ones)
        const existingCodes = new Set(parsed.map((e: any) => e?.employeeCode?.toUpperCase()));
        let mergedWithSeed = false;
        const mergedList = [...parsed];
        for (const seedEmp of EMPLOYEE_DATA) {
            if (!existingCodes.has(seedEmp.employeeCode.toUpperCase())) {
                console.log(`[getEmployees] Merging missing seed employee: ${seedEmp.employeeCode} (${seedEmp.name})`);
                mergedList.push(seedEmp);
                mergedWithSeed = true;
            }
        }
        
        let needsUpdate = mergedWithSeed;
        const healed: Employee[] = [];
        
        for (let i = 0; i < mergedList.length; i++) {
            const emp = mergedList[i];
            if (!emp || typeof emp !== 'object') {
                console.warn(`[getEmployees] Found invalid employee at index ${i}:`, emp);
                needsUpdate = true;
                continue;
            }
            
            let isModified = false;
            const healedEmp = { ...emp };
            
            if (!healedEmp.designation) {
                healedEmp.designation = 'TA';
                isModified = true;
            }
            
            if (!healedEmp.employeeCode) {
                const zoneLetter = healedEmp.zone ? healedEmp.zone.toUpperCase().charAt(0) : 'W';
                const cleanHq = healedEmp.hq ? healedEmp.hq.trim().toUpperCase().replace(/[^A-Z]/g, '') : 'HQ';
                const hqCode = cleanHq.substring(0, 3).padEnd(3, 'X');
                
                const cleanName = healedEmp.name ? healedEmp.name.trim().replace(/[^A-Za-z\s]/g, '') : 'TA';
                const initials = cleanName.split(/\s+/).map((n: string) => n[0]).join('').toUpperCase().substring(0, 3).padEnd(2, 'X');
                
                const baseCode = `TA-${zoneLetter}-${hqCode}-${initials}`;
                const counter = i + 1;
                healedEmp.employeeCode = `${baseCode}${String(counter).padStart(2, '0')}`;
                isModified = true;
                console.log(`[getEmployees] Healed missing employeeCode at index ${i}: generated ${healedEmp.employeeCode} for ${healedEmp.name}`);
            }
            
            if (isModified) {
                needsUpdate = true;
            }
            
            healed.push(healedEmp as Employee);
        }
        
        if (needsUpdate) {
            console.log(`[getEmployees] Saving healed/merged list of length ${healed.length} to localStorage.`);
            localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(healed));
        }
        
        return healed;
    } catch (e) {
        console.error('[getEmployees] Failed to parse saved employees, re-seeding:', e);
        const seedData = [...EMPLOYEE_DATA];
        localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(seedData));
        return seedData;
    }
}

export function getTAs(): Employee[] {
    return getEmployees().filter(emp => emp.designation.toUpperCase() === 'TA');
}

export function addTA(ta: Omit<Employee, 'designation'> & { designation?: string }): Employee {
    const newTA: Employee = {
        ...ta,
        designation: ta.designation || 'TA'
    };
    
    console.log('[addTA] Attempting to add employee:', newTA.employeeCode, newTA.name);
    const employees = getEmployees();
    console.log(`[addTA] Current employee count before add: ${employees.length}`);
    
    // Check if employee code already exists to avoid duplicates
    const index = employees.findIndex(emp => emp.employeeCode === newTA.employeeCode);
    if (index !== -1) {
        console.log(`[addTA] Employee code ${newTA.employeeCode} already exists at index ${index}. Updating dynamic info.`);
        employees[index] = newTA;
    } else {
        console.log(`[addTA] Employee code ${newTA.employeeCode} does not exist. Pushing new employee.`);
        employees.push(newTA);
    }
    
    if (typeof window !== 'undefined') {
        const dataToSave = JSON.stringify(employees);
        console.log(`[addTA] Writing ${employees.length} employees to localStorage key '${EMPLOYEES_KEY}'.`);
        localStorage.setItem(EMPLOYEES_KEY, dataToSave);
        
        // Verify the save was successful
        const verification = localStorage.getItem(EMPLOYEES_KEY);
        if (verification) {
            const verifiedList = JSON.parse(verification);
            const found = verifiedList.find((e: any) => e.employeeCode === newTA.employeeCode);
            console.log(`[addTA] Verified save success: found = ${!!found}, verifiedList length = ${verifiedList.length}`);
        } else {
            console.error('[addTA] FAILED to persist employee data to localStorage (getItem returned null after set)!');
        }
    } else {
        console.warn('[addTA] window is undefined, cannot save to localStorage!');
    }
    return newTA;
}

export function generateEmployeeCode(
    name: string,
    zone: string,
    district: string,
    hq: string,
    designation: string,
    doj: string
): string {
    const employees = getEmployees();
    const existingCodes = employees.map(e => e.employeeCode.toUpperCase());

    // 1. Designation Code
    let desigCode = designation ? designation.trim().toUpperCase() : 'EMP';
    const desigMap: Record<string, string> = {
        'TECHNICAL ASSISTANT': 'TA',
        'MARKET DEVELOPMENT OFFICER': 'MDO',
        'REGIONAL FIELD OFFICER': 'RF',
        'ZONAL HEAD': 'ZH',
        'SYSTEM ADMINISTRATOR': 'ADM',
        'ADMIN': 'ADM',
        'PDM': 'PDM',
        'PDAM': 'PDAM',
        'AS': 'AS',
        'SRF': 'SRF',
        'JRF': 'JRF',
        'RA': 'RA',
        'PDO': 'PDO',
        'ASSISTANT': 'AST',
        'TECH ADVISOR': 'ADV'
    };
    if (desigMap[desigCode]) {
        desigCode = desigMap[desigCode];
    } else if (desigCode.length > 4) {
        desigCode = desigCode.substring(0, 3);
    }

    // 2. Zone Letter
    const zoneLetter = zone ? zone.trim().toUpperCase().charAt(0) : 'W';

    // 3. Location Code (HQ preferred, then District, fallback to LOC)
    const loc = hq ? hq : (district ? district : 'HQ');
    const cleanLoc = loc.trim().toUpperCase().replace(/[^A-Z]/g, '');
    const locCode = cleanLoc.substring(0, 3).padEnd(3, 'X');

    // 4. Initials Segment (e.g. "John Doe" -> "JD", "Adi" -> "AD")
    let cleanName = name ? name.trim().replace(/^(dr\.|mr\.|mrs\.|ms\.)\s+/i, '') : '';
    cleanName = cleanName.replace(/[^A-Za-z\s]/g, '');
    const nameParts = cleanName.split(/\s+/).filter(Boolean);
    
    let initials = '';
    if (nameParts.length >= 2) {
        initials = (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase();
    } else if (nameParts.length === 1) {
        const part = nameParts[0];
        initials = part.substring(0, 2).toUpperCase().padEnd(2, 'X');
    } else {
        initials = 'XX';
    }

    // 5. Year of Joining
    let yearCode = '26'; // fallback to current short year
    if (doj) {
        if (doj.includes('-')) {
            const parts = doj.split('-');
            if (parts[0].length === 4) {
                yearCode = parts[0].substring(2, 4);
            } else if (parts[2].length === 4) {
                yearCode = parts[2].substring(2, 4);
            }
        } else if (doj.includes('/')) {
            const parts = doj.split('/');
            if (parts[2] && parts[2].length === 4) {
                yearCode = parts[2].substring(2, 4);
            }
        }
    } else {
        yearCode = String(new Date().getFullYear()).substring(2, 4);
    }

    const baseCode = `${desigCode}${zoneLetter}${locCode}${initials}${yearCode}`;
    
    let counter = 1;
    let finalCode = `${baseCode}${String(counter).padStart(2, '0')}`;
    
    while (existingCodes.includes(finalCode)) {
        counter++;
        finalCode = `${baseCode}${String(counter).padStart(2, '0')}`;
    }
    
    return finalCode;
}

export function generateTACode(name: string, zone: string, hq: string): string {
    return generateEmployeeCode(name, zone, '', hq, 'TA', '');
}

export function deleteEmployee(employeeCode: string): void {
    if (typeof window === 'undefined') return;
    const employees = getEmployees();
    const updated = employees.filter(emp => emp.employeeCode !== employeeCode);
    localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(updated));
}
