export function generateEmployeeId(name: string, zone: string, designation: string): string {
    const company = "TB";
    const year = new Date().getFullYear();
    const zoneCode = zone.toUpperCase().substring(0, 4);
    const designCode = designation.toUpperCase().substring(0, 3);
    
    // Get initials (e.g., "John Doe" -> "JD")
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
    
    return `${company}-${zoneCode}-${designCode}-${initials}-${year}`;
}

export function formatDate(date: string | Date): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}
