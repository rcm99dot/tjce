import { useState, useEffect } from 'react';
import { ProgressState, TopicProgress } from '../types';

const STORAGE_KEY = 'tjce_study_progress';

const defaultTopicProgress: TopicProgress = {
  teoria: false,
  questoes: false,
  cards: false,
  r1: false,
  r2: false,
  r3: false,
};

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch (e) {
      console.error('Failed to load progress from local storage', e);
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const toggleProgress = (topicId: string, field: keyof TopicProgress) => {
    setProgress((prev) => {
      const topicState = prev[topicId] || { ...defaultTopicProgress };
      return {
        ...prev,
        [topicId]: {
          ...topicState,
          [field]: !topicState[field],
        },
      };
    });
  };

  const calculateOverallProgress = (totalTopics: number) => {
    const totalFields = totalTopics * 6; // 6 fields per topic
    let completedFields = 0;

    Object.values(progress).forEach((topicProgress) => {
      if (topicProgress.teoria) completedFields++;
      if (topicProgress.questoes) completedFields++;
      if (topicProgress.cards) completedFields++;
      if (topicProgress.r1) completedFields++;
      if (topicProgress.r2) completedFields++;
      if (topicProgress.r3) completedFields++;
    });

    if (totalFields === 0) return 0;
    return Math.round((completedFields / totalFields) * 100);
  };

  const calculateSubjectProgress = (topicIds: string[]) => {
    const totalFields = topicIds.length * 6;
    let completedFields = 0;

    topicIds.forEach((id) => {
      const topicProgress = progress[id];
      if (topicProgress) {
        if (topicProgress.teoria) completedFields++;
        if (topicProgress.questoes) completedFields++;
        if (topicProgress.cards) completedFields++;
        if (topicProgress.r1) completedFields++;
        if (topicProgress.r2) completedFields++;
        if (topicProgress.r3) completedFields++;
      }
    });

    if (totalFields === 0) return 0;
    return Math.round((completedFields / totalFields) * 100);
  };

  return {
    progress,
    toggleProgress,
    calculateOverallProgress,
    calculateSubjectProgress,
  };
}
