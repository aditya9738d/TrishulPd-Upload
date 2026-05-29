import { useState, useCallback, useEffect } from 'react';

export interface FormData {
    employee?: any;
    location?: any;
    study?: any;
    crop?: any;
    farmer?: any;
    pillar?: any;
    product?: any;
    application?: any;
    treatments?: any[];
    observations?: any;
}

export function useForm(totalSteps: number) {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<FormData>({});
    const [completedSteps, setCompletedSteps] = useState<number[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('tb_upload_form_data');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setFormData(parsed.formData || {});
                setCompletedSteps(parsed.completedSteps || []);
                setCurrentStep(parsed.currentStep || 1);
            } catch (e) {
                console.error('Error loading form data', e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save to localStorage whenever state changes
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('tb_upload_form_data', JSON.stringify({
                formData,
                completedSteps,
                currentStep
            }));
        }
    }, [formData, completedSteps, currentStep, isLoaded]);

    const nextStep = useCallback(() => {
        if (currentStep < totalSteps) {
            setCompletedSteps(prev => [...new Set([...prev, currentStep])]);
            setCurrentStep(prev => prev + 1);
        }
    }, [currentStep, totalSteps]);

    const prevStep = useCallback(() => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        }
    }, [currentStep]);

    const updateFormData = useCallback((section: keyof FormData, data: any) => {
        setFormData(prev => {
            // If data is an array, replace the section entirely
            if (Array.isArray(data)) {
                return {
                    ...prev,
                    [section]: data
                };
            }
            // Otherwise, perform a shallow merge
            return {
                ...prev,
                [section]: {
                    ...(prev[section] || {}),
                    ...data
                }
            };
        });
    }, []);

    const setSectionData = useCallback((section: keyof FormData, data: any) => {
        setFormData(prev => ({
            ...prev,
            [section]: data
        }));
    }, []);

    const loadFormData = useCallback((data: any) => {
        setFormData(data.formData || data || {});
        setCompletedSteps(data.completedSteps || [1, 2, 3, 4]);
        setCurrentStep(1); // Start at beginning to allow full review
    }, []);

    return {
        currentStep,
        setCurrentStep,
        formData,
        updateFormData,
        setSectionData,
        loadFormData,
        nextStep,
        prevStep,
        completedSteps,
        isLoaded
    };
}
