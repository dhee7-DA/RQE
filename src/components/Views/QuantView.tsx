import React from 'react';
import { SubjectWorkbench } from './SubjectWorkbench';
import { QUANT_FULL_CHAPTERS } from '../../data/quantChaptersFull';

export const QuantView: React.FC = () => {
  return (
    <SubjectWorkbench
      pillarLabel="Pillar Q · Full Syllabus Map"
      heading="Quantitative Aptitude Workbench (14 Chapters)"
      chapters={QUANT_FULL_CHAPTERS}
      categoryOptions={[
        { id: 'Arithmetic', label: 'Arithmetic' },
        { id: 'Numbers & Algebra', label: 'Numbers & Algebra' },
        { id: 'Geometry & Mensuration', label: 'Geometry & 3D' },
        { id: 'Modern Math', label: 'Modern Math' },
        { id: 'Data Interpretation', label: 'DI & Caselets' },
      ]}
    />
  );
};
