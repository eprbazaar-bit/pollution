import { KC_TOPICS_PART_1 } from './kcTopicsPart1';
import { KC_TOPICS_PART_2 } from './kcTopicsPart2';
import {
  KNOWLEDGE_AUDIENCES,
  KNOWLEDGE_TOPIC_CATEGORIES,
  LAST_VERIFIED_LABEL,
  type AudienceSlug,
  type AudienceTrack,
  type KnowledgeTopic,
  type KnowledgeTopicCategory,
  type RuleStatus,
} from './knowledgeCentreTypes';

export {
  KNOWLEDGE_AUDIENCES,
  KNOWLEDGE_TOPIC_CATEGORIES,
  LAST_VERIFIED_LABEL,
  type AudienceSlug,
  type AudienceTrack,
  type KnowledgeTopic,
  type KnowledgeTopicCategory,
  type RuleStatus,
};

export const KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  ...KC_TOPICS_PART_1,
  ...KC_TOPICS_PART_2,
];

export function getKnowledgeTopicBySlug(slug: string): KnowledgeTopic | undefined {
  return KNOWLEDGE_TOPICS.find((t) => t.slug === slug);
}

export function getAudienceTrackBySlug(slug: string): AudienceTrack | undefined {
  return KNOWLEDGE_AUDIENCES.find((a) => a.slug === slug);
}

export function getTopicsForAudience(audience: AudienceSlug): KnowledgeTopic[] {
  return KNOWLEDGE_TOPICS.filter((t) => t.audiences.includes(audience));
}
