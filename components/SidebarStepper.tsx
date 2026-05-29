import React from 'react';

interface Step {
    number: number;
    label: string;
}

interface SidebarStepperProps {
    steps: Step[];
    currentStep: number;
    completedSteps: number[];
}

export const SidebarStepper: React.FC<SidebarStepperProps> = ({ steps, currentStep, completedSteps }) => {
    return (
        <div className="stepper-container">
            {steps.map((step) => {
                const isActive = step.number === currentStep;
                const isCompleted = completedSteps.includes(step.number) && step.number < currentStep;

                return (
                    <div 
                        key={step.number} 
                        className={`stepper-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                    >
                        <div className="stepper-circle">
                            <span className="stepper-number">{step.number}</span>
                            <svg className="stepper-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                        {step.number !== steps.length && <div className="stepper-line"></div>}
                        <span className="stepper-label">{step.label}</span>
                    </div>
                );
            })}
        </div>
    );
};
