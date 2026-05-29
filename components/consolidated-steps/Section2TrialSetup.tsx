import React, { useState, useEffect, useMemo } from 'react';
import { AutocompleteInput } from '../AutocompleteInput';
import { TYPE_OF_STUDY_OPTIONS, DESIGN_TYPE_OPTIONS, SOIL_TYPE_OPTIONS, CROP_CATEGORY_DATA, CROP_SEASON_OPTIONS, PILLAR_DATA, FORMULATION_TYPE_OPTIONS } from '@/lib/constants';

interface Section2Props {
    formData: any;
    onUpdate: (section: any, data: any) => void;
    onNext: () => void;
    onBack: () => void;
}

export const Section2TrialSetup: React.FC<Section2Props> = ({ formData, onUpdate, onNext, onBack }) => {
    const study = formData.study || {};
    const crop = formData.crop || {};
    const pillar = formData.pillar || {};
    const product = formData.product || {};

    const [crops, setCrops] = useState<string[]>([]);
    const pillarOptions = useMemo(() => PILLAR_DATA.map(p => `${p.pillarCode} - ${p.pillarName}`), []);
    const cropCategories = useMemo(() => Object.keys(CROP_CATEGORY_DATA), []);

    useEffect(() => {
        if (crop.category && CROP_CATEGORY_DATA[crop.category]) {
            setCrops(CROP_CATEGORY_DATA[crop.category]);
        } else {
            setCrops([]);
        }
    }, [crop.category]);

    const handlePillarSelect = (val: string) => {
        const code = val.split(' - ')[0];
        const p = PILLAR_DATA.find(item => item.pillarCode === code);
        if (p) {
            onUpdate('pillar', {
                name: p.pillarName,
                code: p.pillarCode,
                productCode: p.productCode,
                objective: p.objective,
                yearOfInnovation: p.yearOfInnovation,
                yearOfRejection: p.yearOfRejection
            });
        }
    };

    return (
        <div className="step active">
            <div className="form-section-title">2.1 STUDY & CROP</div>
            <div className="form-section">
                <div className="form-row three-col">
                    <AutocompleteInput
                        id="typeOfStudy"
                        label="Study Type"
                        placeholder="Select..."
                        options={TYPE_OF_STUDY_OPTIONS}
                        value={study.type || ''}
                        onChange={(val) => onUpdate('study', { ...study, type: val })}
                    />
                    <AutocompleteInput
                        id="cropCategory"
                        label="Crop Category"
                        placeholder="Select..."
                        options={cropCategories}
                        value={crop.category || ''}
                        onChange={(val) => onUpdate('crop', { ...crop, category: val, name: '' })}
                    />
                    <AutocompleteInput
                        id="crop"
                        label="Crop Name"
                        placeholder="Select..."
                        options={crops}
                        value={crop.name || ''}
                        onChange={(val) => onUpdate('crop', { ...crop, name: val })}
                        disabled={!crop.category}
                    />
                </div>
                <div className="form-row two-col">
                    <AutocompleteInput
                        id="soilType"
                        label="Soil Type"
                        placeholder="Select..."
                        options={SOIL_TYPE_OPTIONS}
                        value={study.soilType || ''}
                        onChange={(val) => onUpdate('study', { ...study, soilType: val })}
                    />
                    <AutocompleteInput
                        id="cropSeason"
                        label="Season"
                        placeholder="Select..."
                        options={CROP_SEASON_OPTIONS}
                        value={crop.season || ''}
                        onChange={(val) => onUpdate('crop', { ...crop, season: val })}
                    />
                </div>
            </div>

            <div className="form-section-title">2.2 TRIAL PILLAR & PRODUCT</div>
            <div className="form-section">
                <div className="form-row two-col">
                    <AutocompleteInput
                        id="pillarCode"
                        label="Pillar Code"
                        placeholder="Type to search..."
                        options={pillarOptions}
                        value={pillar.code ? `${pillar.code} - ${pillar.name}` : ''}
                        onChange={() => {}}
                        onSelect={handlePillarSelect}
                    />
                    <div className="form-group">
                        <label className="form-label">Trial Objective</label>
                        <input 
                            type="text" 
                            className="form-input" 
                            value={pillar.objective || ''} 
                            onChange={(e) => onUpdate('pillar', { ...pillar, objective: e.target.value })}
                            placeholder="Enter objective"
                        />
                    </div>
                </div>
                <div className="form-row two-col">
                    <div className="form-group">
                        <label className="form-label">Product Batch No.</label>
                        <input 
                            type="text" 
                            className="form-input" 
                            value={product.batchNo || ''} 
                            onChange={(e) => onUpdate('product', { ...product, batchNo: e.target.value })}
                            placeholder="Enter batch no."
                        />
                    </div>
                    <AutocompleteInput
                        id="formulationType"
                        label="Formulation Type"
                        placeholder="Select..."
                        options={FORMULATION_TYPE_OPTIONS}
                        value={product.formulationType || ''}
                        onChange={(val) => onUpdate('product', { ...product, formulationType: val })}
                    />
                </div>
            </div>

            <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={onBack}>← Back</button>
                <button type="button" className="btn btn-primary" onClick={onNext}>Next: Execution Data →</button>
            </div>
        </div>
    );
};
