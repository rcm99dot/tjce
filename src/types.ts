export type Category = 'Conhecimentos Gerais' | 'Conhecimentos Específicos';

export interface Topic {
  id: string;
  title: string;
}

export interface Subject {
  id: string;
  title: string;
  category: Category;
  topics: Topic[];
}

export interface TopicProgress {
  teoria: boolean;
  questoes: boolean;
  cards: boolean;
  r1: boolean;
  r2: boolean;
  r3: boolean;
}

export interface ProgressState {
  [topicId: string]: TopicProgress;
}
