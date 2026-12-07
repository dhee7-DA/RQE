import { QUANT_SIMPLE_GUIDES, type SimpleTopicGuide, type EasyWorkedExample } from './simpleExplanationsQuant';
import { REASONING_SIMPLE_GUIDES } from './simpleExplanationsReasoning';
import { ENGLISH_SIMPLE_GUIDES } from './simpleExplanationsEnglish';

export type { SimpleTopicGuide, EasyWorkedExample };

export const ALL_SIMPLE_GUIDES: Record<string, SimpleTopicGuide> = {
  ...QUANT_SIMPLE_GUIDES,
  ...REASONING_SIMPLE_GUIDES,
  ...ENGLISH_SIMPLE_GUIDES,
};

export function getSimpleGuide(typeId: string): SimpleTopicGuide | null {
  return ALL_SIMPLE_GUIDES[typeId] || null;
}
