'use client';
import React, { useRef, useEffect, useState, useCallback } from 'react';

interface SpreadsheetPopupProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: any[]) => void;
    treatments: any[];
    currentData: any[];
    parameterName: string;
    timePoint: string;
    applicationName: string;
}

// Helper: Calculate stats for a row given 6 values (R1P1, R1P2, R2P1, R2P2, R3P1, R3P2)
function calcRowStats(values: (number | string)[]) {
    const nums = values.map(v => typeof v === 'string' ? parseFloat(v) : v).map(v => isNaN(v) ? 0 : v);
    const r1Avg = (nums[0] + nums[1]) / 2;
    const r2Avg = (nums[2] + nums[3]) / 2;
    const r3Avg = (nums[4] + nums[5]) / 2;
    const avg = (r1Avg + r2Avg + r3Avg) / 3;
    const variance = ((r1Avg - avg) ** 2 + (r2Avg - avg) ** 2 + (r3Avg - avg) ** 2) / 2; // sample variance (n-1)
    const sd = Math.sqrt(variance);
    return { avg, sd };
}

export const SpreadsheetPopup: React.FC<SpreadsheetPopupProps> = ({
    isOpen,
    onClose,
    onSave,
    treatments,
    currentData,
    parameterName,
    timePoint,
    applicationName
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const spreadsheetRef = useRef<any>(null);
    const [isReady, setIsReady] = useState(false);
    const [activeCell, setActiveCell] = useState('A1');
    const [activeCellValue, setActiveCellValue] = useState('');

    const buildSpreadsheetData = useCallback(() => {
        const rows: any[][] = [];
        const treatmentList = currentData.length > 0 ? currentData : treatments;

        treatmentList.forEach((t: any, idx: number) => {
            const label = t.no || `T${idx + 1}`;
            const treatName = t.treatment || '';
            const r1p1 = t.r1?.p1 !== undefined && t.r1?.p1 !== '' ? Number(t.r1.p1) : '';
            const r1p2 = t.r1?.p2 !== undefined && t.r1?.p2 !== '' ? Number(t.r1.p2) : '';
            const r2p1 = t.r2?.p1 !== undefined && t.r2?.p1 !== '' ? Number(t.r2.p1) : '';
            const r2p2 = t.r2?.p2 !== undefined && t.r2?.p2 !== '' ? Number(t.r2.p2) : '';
            const r3p1 = t.r3?.p1 !== undefined && t.r3?.p1 !== '' ? Number(t.r3.p1) : '';
            const r3p2 = t.r3?.p2 !== undefined && t.r3?.p2 !== '' ? Number(t.r3.p2) : '';
            
            // Calculate stats
            const stats = calcRowStats([r1p1, r1p2, r2p1, r2p2, r3p1, r3p2]);
            const avgStr = stats.avg ? stats.avg.toFixed(2) : '0.00';
            const sdStr = stats.sd ? stats.sd.toFixed(2) : '0.00';
            
            rows.push([label, treatName, r1p1, r1p2, r2p1, r2p2, r3p1, r3p2, avgStr, sdStr, '']);
        });

        // Calculate % Change relative to T1
        const t1Avg = parseFloat(rows[0]?.[8]) || 0;
        rows.forEach((row, idx) => {
            if (idx === 0) {
                row[10] = '0.00';
            } else {
                const rowAvg = parseFloat(row[8]) || 0;
                row[10] = t1Avg !== 0 ? ((rowAvg - t1Avg) / t1Avg * 100).toFixed(2) : '0.00';
            }
        });

        return rows;
    }, [currentData, treatments]);

    // Recalculate computed columns when data changes
    const recalcComputedCols = useCallback((instance: any) => {
        if (!instance) return;
        try {
            const getData = instance.getData || instance.jspreadsheet?.getData;
            const setValue = instance.setValueFromCoords || instance.jspreadsheet?.setValueFromCoords;
            if (!getData || !setValue) return;
            
            const data = getData.call(instance.jspreadsheet || instance);
            const validRows = data.filter((r: any[]) => r[0] && String(r[0]).trim() !== '');
            
            // Compute AVG and SD for each row
            let t1Avg = 0;
            validRows.forEach((row: any[], idx: number) => {
                const stats = calcRowStats([row[2], row[3], row[4], row[5], row[6], row[7]]);
                const avgStr = stats.avg ? stats.avg.toFixed(2) : '0.00';
                const sdStr = stats.sd ? stats.sd.toFixed(2) : '0.00';
                
                if (idx === 0) t1Avg = stats.avg;
                const pctChange = idx === 0 ? '0.00' : (t1Avg !== 0 ? ((stats.avg - t1Avg) / t1Avg * 100).toFixed(2) : '0.00');
                
                // Only update columns I(8), J(9), K(10) if they have actually changed
                const currentAvg = String(row[8] ?? '');
                const currentSd = String(row[9] ?? '');
                const currentPctChange = String(row[10] ?? '');

                if (currentAvg !== avgStr) {
                    setValue.call(instance.jspreadsheet || instance, 8, idx, avgStr, true);
                }
                if (currentSd !== sdStr) {
                    setValue.call(instance.jspreadsheet || instance, 9, idx, sdStr, true);
                }
                if (currentPctChange !== pctChange) {
                    setValue.call(instance.jspreadsheet || instance, 10, idx, pctChange, true);
                }
            });
        } catch (err) {
            console.warn('Recalc error:', err);
        }
    }, []);

    useEffect(() => {
        if (!isOpen || !containerRef.current) return;

        const initSpreadsheet = async () => {
            try {
                const jspreadsheetModule = await import('jspreadsheet-ce');
                const jspreadsheet = jspreadsheetModule.default || jspreadsheetModule;

                // Load CSS from public directory
                if (!document.getElementById('jss-css-link')) {
                    const link1 = document.createElement('link');
                    link1.id = 'jss-css-link';
                    link1.rel = 'stylesheet';
                    link1.href = '/css/jspreadsheet.css';
                    document.head.appendChild(link1);

                    const link2 = document.createElement('link');
                    link2.id = 'jsuites-css-link';
                    link2.rel = 'stylesheet';
                    link2.href = '/css/jsuites.css';
                    document.head.appendChild(link2);
                }

                if (containerRef.current && !spreadsheetRef.current) {
                    containerRef.current.innerHTML = '';

                    const data = buildSpreadsheetData();
                    const rowCount = data.length;

                    // v5 API: use worksheets array
                    const instance = jspreadsheet(containerRef.current, {
                        worksheets: [{
                            data: data,
                            columns: [
                                { title: 'No.', width: 55, readOnly: true, align: 'center' },
                                { title: 'Treatment', width: 180, readOnly: true },
                                { title: 'R1-P1', width: 85, type: 'numeric' as any },
                                { title: 'R1-P2', width: 85, type: 'numeric' as any },
                                { title: 'R2-P1', width: 85, type: 'numeric' as any },
                                { title: 'R2-P2', width: 85, type: 'numeric' as any },
                                { title: 'R3-P1', width: 85, type: 'numeric' as any },
                                { title: 'R3-P2', width: 85, type: 'numeric' as any },
                                { title: 'AVG', width: 90, readOnly: true, align: 'center' },
                                { title: 'SD', width: 90, readOnly: true, align: 'center' },
                                { title: '% CHG', width: 90, readOnly: true, align: 'center' },
                            ],
                            minDimensions: [11, Math.max(rowCount, 3)] as any,
                            tableOverflow: true,
                            tableWidth: '100%' as any,
                            tableHeight: '100%' as any,
                            allowInsertRow: true,
                            allowDeleteRow: true,
                            allowInsertColumn: false,
                            allowDeleteColumn: false,
                            columnSorting: false,
                        }],
                        tabs: false,
                        onchange: (instance: any, cell: any, x: any, y: any, value: any) => {
                            // Skip recalculation if the edited cell is one of the computed columns (colIndex >= 8)
                            if (x !== undefined && x !== null && Number(x) >= 8) {
                                return;
                            }
                            // Recalculate AVG, SD, % Change on any edit
                            recalcComputedCols(instance);
                        },
                        onselection: (_instance: any, x1: number, y1: number) => {
                            const colLetter = String.fromCharCode(65 + x1);
                            const cellName = `${colLetter}${y1 + 1}`;
                            setActiveCell(cellName);
                            try {
                                const fn = _instance.getValueFromCoords || _instance.jspreadsheet?.getValueFromCoords;
                                if (fn) {
                                    const val = fn.call(_instance.jspreadsheet || _instance, x1, y1);
                                    setActiveCellValue(String(val ?? ''));
                                }
                            } catch {
                                setActiveCellValue('');
                            }
                        },
                    });

                    spreadsheetRef.current = instance;
                    setIsReady(true);
                }
            } catch (err) {
                console.error('Failed to load jspreadsheet:', err);
            }
        };

        const timer = setTimeout(initSpreadsheet, 100);

        return () => {
            clearTimeout(timer);
            if (spreadsheetRef.current) {
                try {
                    const destroyFn = spreadsheetRef.current.destroy || spreadsheetRef.current.jspreadsheet?.destroy;
                    if (destroyFn) destroyFn.call(spreadsheetRef.current.jspreadsheet || spreadsheetRef.current);
                } catch { }
                spreadsheetRef.current = null;
            }
            if (containerRef.current) {
                containerRef.current.innerHTML = '';
            }
            setIsReady(false);
            setActiveCell('A1');
            setActiveCellValue('');
        };
    }, [isOpen, buildSpreadsheetData, recalcComputedCols]);

    const handleSave = () => {
        if (!spreadsheetRef.current) return;
        
        let rawData: any[][];
        try {
            // v5: access the first worksheet
            const ws = spreadsheetRef.current[0] || spreadsheetRef.current;
            const getDataFn = ws.getData || ws.jspreadsheet?.getData;
            rawData = getDataFn ? getDataFn.call(ws.jspreadsheet || ws) : [];
        } catch {
            rawData = [];
        }
        
        const parsed = rawData.filter((row: any[]) => row[0] && String(row[0]).trim() !== '').map((row: any[]) => {
            const safeStr = (v: any) => (v !== '' && v !== null && v !== undefined) ? String(v) : '';
            const safeNum = (v: any) => {
                const n = parseFloat(v);
                return isNaN(n) ? '0.00' : n.toFixed(2);
            };

            return {
                no: row[0],
                treatment: row[1] || '',
                r1: { p1: safeStr(row[2]), p2: safeStr(row[3]) },
                r2: { p1: safeStr(row[4]), p2: safeStr(row[5]) },
                r3: { p1: safeStr(row[6]), p2: safeStr(row[7]) },
                avg: safeNum(row[8]),
                sd: safeNum(row[9]),
                percentChange: safeNum(row[10])
            };
        });

        onSave(parsed);
    };

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(6px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }} onClick={onClose}>
            <div style={{
                width: '96vw',
                maxWidth: '1300px',
                height: '88vh',
                maxHeight: '780px',
                background: '#ffffff',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 25px 60px rgba(0,0,0,0.35)',
                overflow: 'hidden',
            }} onClick={(e) => e.stopPropagation()}>
                
                {/* ─── Title Bar (Excel green) ─── */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 16px',
                    background: '#217346',
                    color: 'white',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                            fontSize: '1.2rem',
                            background: 'rgba(255,255,255,0.18)',
                            width: '34px',
                            height: '34px',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.9375rem', fontWeight: 700, letterSpacing: '-0.01em' }}>
                                Observation Spreadsheet
                            </div>
                            <div style={{ fontSize: '0.6875rem', opacity: 0.85 }}>
                                {applicationName} › {parameterName} › {timePoint}
                            </div>
                        </div>
                    </div>
                    <button onClick={onClose} style={{
                        background: 'rgba(255,255,255,0.15)',
                        border: 'none',
                        color: 'white',
                        width: '30px',
                        height: '30px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>✕</button>
                </div>

                {/* ─── Formula Bar ─── */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '4px 12px',
                    background: '#f3f4f6',
                    borderBottom: '1px solid #d1d5db',
                    gap: '8px',
                    height: '32px',
                }}>
                    <div style={{
                        background: '#fff',
                        border: '1px solid #d1d5db',
                        borderRadius: '3px',
                        padding: '2px 10px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: '#374151',
                        minWidth: '50px',
                        textAlign: 'center',
                        fontFamily: 'Consolas, monospace',
                    }}>{activeCell}</div>
                    <div style={{
                        fontStyle: 'italic',
                        fontWeight: 700,
                        color: '#6b7280',
                        fontSize: '0.8rem',
                        marginRight: '4px',
                    }}>fx</div>
                    <div style={{
                        flex: 1,
                        background: '#fff',
                        border: '1px solid #d1d5db',
                        borderRadius: '3px',
                        padding: '2px 8px',
                        fontSize: '0.75rem',
                        fontFamily: 'Consolas, monospace',
                        color: '#111827',
                        overflow: 'hidden',
                        whiteSpace: 'nowrap',
                        textOverflow: 'ellipsis',
                    }}>{activeCellValue}</div>
                </div>

                {/* ─── Info Bar ─── */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '5px 16px',
                    background: '#fafbfc',
                    borderBottom: '1px solid #e5e7eb',
                    fontSize: '0.7rem',
                    color: '#6b7280',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{
                            background: '#dcfce7',
                            color: '#166534',
                            padding: '2px 10px',
                            borderRadius: '10px',
                            fontWeight: 600,
                        }}>{currentData.length || treatments.length} Rows</span>
                        <span style={{ color: '#d1d5db' }}>|</span>
                        <span>C-H: Input &nbsp;•&nbsp; I: AVG &nbsp;•&nbsp; J: STDEV &nbsp;•&nbsp; K: %CHG vs T1 (auto-calculated on edit)</span>
                    </div>
                    <span style={{ color: isReady ? '#16a34a' : '#9ca3af', fontWeight: 600 }}>
                        {isReady ? '● Ready' : '○ Loading...'}
                    </span>
                </div>

                {/* ─── Spreadsheet Grid ─── */}
                <div style={{
                    flex: 1,
                    overflow: 'auto',
                    background: '#fff',
                    position: 'relative',
                }}>
                    <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
                    {!isReady && (
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'rgba(255,255,255,0.9)',
                        }}>
                            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <svg style={{ width: '3rem', height: '3rem', color: 'var(--primary)', marginBottom: '0.5rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                                <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Initializing spreadsheet...</div>
                            </div>
                        </div>
                    )}
                </div>

                {/* ─── Footer ─── */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 16px',
                    background: '#f8fafb',
                    borderTop: '1px solid #e5e7eb',
                }}>
                    <div style={{ fontSize: '0.675rem', color: '#9ca3af' }}>
                        AVG = mean(R1avg, R2avg, R3avg) &nbsp;•&nbsp; SD = STDEV.S &nbsp;•&nbsp; %Chg = (Avg − T1) / T1 × 100
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button className="btn btn-secondary" onClick={onClose} style={{ padding: '7px 16px', fontSize: '0.8125rem' }}>
                            Cancel
                        </button>
                        <button className="btn btn-primary" onClick={handleSave} style={{ padding: '7px 20px', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                            <svg style={{ width: '1rem', height: '1rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                            </svg>
                            Save to Form
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
