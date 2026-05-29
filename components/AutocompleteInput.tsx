import React, { useState, useEffect, useRef, useCallback } from 'react';

interface AutocompleteInputProps {
    id: string;
    label: string;
    placeholder: string;
    options: string[];
    value: string;
    onChange: (value: string) => void;
    onSelect?: (value: string) => void;
    required?: boolean;
    disabled?: boolean;
    hint?: string;
    error?: string;
}

export const AutocompleteInput: React.FC<AutocompleteInputProps> = ({
    id,
    label,
    placeholder,
    options,
    value,
    onChange,
    onSelect,
    required,
    disabled,
    hint,
    error
}) => {
    const [showDropdown, setShowDropdown] = useState(false);
    const [filteredOptions, setFilteredOptions] = useState<string[]>([]);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const nextOptions = value.trim() === '' 
            ? options 
            : options.filter(opt => opt.toLowerCase().includes(value.toLowerCase()));
        
        // Only update if the options have actually changed
        setFilteredOptions(prev => {
            if (JSON.stringify(prev) === JSON.stringify(nextOptions)) return prev;
            return nextOptions;
        });
    }, [value, options]);

    const handleFocus = () => {
        if (!disabled) {
            setShowDropdown(true);
        }
    };

    const handleBlur = () => {
        // Small delay to allow click events on dropdown items
        setTimeout(() => {
            if (document.activeElement !== containerRef.current) {
                setShowDropdown(false);
            }
        }, 200);
    };

    const handleSelect = (val: string) => {
        onChange(val);
        setShowDropdown(false);
        if (onSelect) onSelect(val);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!showDropdown) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHighlightedIndex(prev => Math.min(prev + 1, filteredOptions.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlightedIndex(prev => Math.max(prev - 1, -1));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
                handleSelect(filteredOptions[highlightedIndex]);
            }
        } else if (e.key === 'Escape') {
            setShowDropdown(false);
        }
    };

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="form-group" ref={containerRef}>
            <label className="form-label" htmlFor={id}>{label}</label>
            <div className="autocomplete-container">
                <input
                    type="text"
                    id={id}
                    className="form-input"
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onKeyDown={handleKeyDown}
                    disabled={disabled}
                    required={required}
                    autoComplete="off"
                />
                <div className={`autocomplete-dropdown ${showDropdown ? 'show' : ''}`}>
                    {filteredOptions.length > 0 ? (
                        filteredOptions.map((opt, idx) => (
                            <div
                                key={idx}
                                className={`autocomplete-item ${idx === highlightedIndex ? 'highlighted' : ''}`}
                                onMouseDown={() => handleSelect(opt)}
                            >
                                {opt}
                            </div>
                        ))
                    ) : (
                        <div className="autocomplete-no-results" style={{ padding: '0.75rem 1rem', fontSize: '0.875rem', color: '#64748b' }}>
                            No results found
                        </div>
                    )}
                </div>
            </div>
            {hint && <div className="form-hint">{hint}</div>}
            {error && <div className="form-error">{error}</div>}
        </div>
    );
};
