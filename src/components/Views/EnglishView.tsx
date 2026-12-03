import React from 'react';
import { SubjectWorkbench } from './SubjectWorkbench';
import { ENGLISH_FULL_CHAPTERS } from '../../data/englishChaptersFull';

export const EnglishView: React.FC = () => {
  return (
    <SubjectWorkbench
      pillarLabel="Pillar E · Full Syllabus Map"
      heading="English & Verbal Ability Workbench (10 Chapters)"
      chapters={ENGLISH_FULL_CHAPTERS}
      categoryOptions={[
        { id: 'Comprehension & Verbal', label: 'RC & Verbal' },
        { id: 'Grammar & Usage', label: 'Grammar & Usage' },
        { id: 'Vocabulary & Idioms', label: 'Vocab & Idioms' },
      ]}
    />
  );
};
