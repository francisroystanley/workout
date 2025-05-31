type Duration = {
  value: number;
  unit: string;
};

type Block = {
  type: string;
  id: string;
  duration?: Duration;
  intensity?: string;
  note?: string;
  reps?: number;
  render: string;
  blocks?: Block[]; // For nested blocks in sets
};

type Segment = {
  title: string;
  blocks: Block[];
};

type Workout = {
  _id: string;
  name: string;
  description: string;
  discipline: string;
  duration: Duration;
  segments: Segment[];
};

export type { Block, Segment, Workout };
