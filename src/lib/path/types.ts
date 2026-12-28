export type GateQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  answer: number;
  why: string;
};

export type Chapter = {
  id: string;
  title: string;
  minutes: number;
  lesson: string[];
  quiz: GateQuestion[];
  passScore: number;
};
