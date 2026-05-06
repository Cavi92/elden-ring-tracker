export type Zone = {
  zone_name: string;
  zone_order: number;
  steps: Step[];
};

export type Step = {
  step_id: string;
  description: string;
  is_done: boolean;
};

export type DataByZone = {
  [id: string]: Step[];
};
