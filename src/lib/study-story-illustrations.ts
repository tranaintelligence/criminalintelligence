import {
  CHAPTER_ILLUSTRATIONS_PART1,
  type StoryIllustrationExample,
} from "./study-story-illustrations-part1";
import { CHAPTER_ILLUSTRATIONS_PART2 } from "./study-story-illustrations-part2";

export type { StoryIllustrationExample };

export const ALL_CHAPTER_ILLUSTRATIONS: Record<string, StoryIllustrationExample[]> = {
  ...CHAPTER_ILLUSTRATIONS_PART1,
  ...CHAPTER_ILLUSTRATIONS_PART2,
};

export function getChapterIllustrations(
  chapterId: string,
  chapterTitle: string,
  statutes: string
): StoryIllustrationExample[] {
  const list = ALL_CHAPTER_ILLUSTRATIONS[chapterId];
  if (list && list.length >= 5) return list;
  return [
    {
      label: `Illustration (a): Direct Application of ${chapterTitle}`,
      situation: `Scenario applying primary statutory ingredients of ${statutes}.`,
      ruleApplied: statutes,
      outcome: "Core rule triggers cleanly once essential preconditions stand satisfied.",
    },
  ];
}
