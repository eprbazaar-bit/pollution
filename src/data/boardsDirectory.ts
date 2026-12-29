import { BOARDS_PART_1 } from './boardsPart1';
import { BOARDS_PART_2 } from './boardsPart2';
import { CPCB_INFO, WBPCB_DEEP_DIVE } from './cpcbDirectoryData';
import {
  BOARDS_LAST_VERIFIED,
  type BoardKind,
  type BoardPortalLink,
  type BoardRegion,
  type CpcbPageData,
  type CpcbPortalEntry,
  type PollutionBoardRecord,
  type WbpcbSectionDetail,
} from './boardsTypes';

export {
  BOARDS_LAST_VERIFIED,
  CPCB_INFO,
  WBPCB_DEEP_DIVE,
  type BoardKind,
  type BoardPortalLink,
  type BoardRegion,
  type CpcbPageData,
  type CpcbPortalEntry,
  type PollutionBoardRecord,
  type WbpcbSectionDetail,
};

export const ALL_STATE_AND_UT_BOARDS: PollutionBoardRecord[] = [
  ...BOARDS_PART_1,
  ...BOARDS_PART_2,
];

export const STATE_BOARDS: PollutionBoardRecord[] = ALL_STATE_AND_UT_BOARDS.filter(
  (b) => b.kind === 'state'
);

export const UT_COMMITTEES: PollutionBoardRecord[] = ALL_STATE_AND_UT_BOARDS.filter(
  (b) => b.kind === 'ut'
);

export function getBoardBySlug(slug: string): PollutionBoardRecord | undefined {
  return ALL_STATE_AND_UT_BOARDS.find((b) => b.slug === slug);
}
