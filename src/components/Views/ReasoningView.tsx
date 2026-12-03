import React from 'react';
import { SubjectWorkbench } from './SubjectWorkbench';
import { REASONING_FULL_CHAPTERS } from '../../data/reasoningChaptersFull';

export const ReasoningView: React.FC = () => {
  return (
    <SubjectWorkbench
      pillarLabel="Pillar R · Full Syllabus Map"
      heading="Reasoning Workbench (14 Chapters)"
      chapters={REASONING_FULL_CHAPTERS}
      categoryOptions={[
        { id: 'Verbal & Analytical', label: 'Verbal & Analytical' },
        { id: 'Puzzles & Arrangements', label: 'Puzzles & DILR' },
        { id: 'Critical Reasoning', label: 'Critical (CAT/CLAT)' },
        { id: 'Non-Verbal', label: 'Non-Verbal' },
      ]}
    />
  );
};
