import { SupportSection } from '../types/study';
import { PART_1_SECTIONS } from './curriculum/part1GeneralAndPlans';
import { PART_2_SECTIONS } from './curriculum/part2ToolsAndApps';
import { PART_3_SECTIONS } from './curriculum/part3ApiSecurityEdu';

export const SUPPORT_SECTIONS: SupportSection[] = [
  ...PART_1_SECTIONS,
  ...PART_2_SECTIONS,
  ...PART_3_SECTIONS,
].sort((a, b) => Number(a.indexLabel) - Number(b.indexLabel));
