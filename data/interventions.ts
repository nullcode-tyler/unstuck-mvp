//How to add more interventions
//You copy one of the { ... } blocks inside the array and change:
//id: short, unique (no spaces), like "breathe-60" or "plan-5min"
//title: what shows in the app
//tags: keywords you’ll filter by later
//minutes: rough estimate
//steps: each step is one string

export type Intervention = {
  id: string;
  title: string;
  tags: string[];
  minutes: number;
  steps: string[];
};

export const interventions: Intervention[] = [
  {
    id: "reset-120",
    title: "2-minute reset",
    tags: ["overwhelmed", "stuck", "low-energy"],
    minutes: 2,
    steps: [
      "Stand up.",
      "Take 3 slow breaths (in 4 seconds, out 6 seconds).",
      "Drink water (or rinse face).",
      "Pick ONE tiny next action you can finish in 2 minutes."
    ]
  },
  {
    id: "next-tiny-step",
    title: "Pick the next tiny step",
    tags: ["indecision", "overthinking"],
    minutes: 3,
    steps: [
      "Write the goal in 1 sentence.",
      "List 3 possible next actions (must be small).",
      "Circle the easiest one.",
      "Do it immediately for 2 minutes."
    ]
  },
  {
    id: "reduce-ambiguity",
    title: "Reduce ambiguity (clarify the task)",
    tags: ["confused", "avoidance"],
    minutes: 5,
    steps: [
      "What does 'done' look like? Write 1 sentence.",
      "What is the FIRST action? Write 1 verb.",
      "What can go wrong? List 2 obstacles.",
      "What’s the simplest workaround for each obstacle?"
    ]
  },
  {
    id: "friction-scan",
    title: "Friction scan",
    tags: ["procrastination", "resistance"],
    minutes: 4,
    steps: [
      "Name the friction: time, uncertainty, effort, fear, boredom, interruption, other.",
      "Rate friction 1–5.",
      "Reduce friction by 1 point (prepare environment, simplify, remove a step, set timer).",
      "Start for 3 minutes."
    ]
  },
  {
    id: "timer-3min",
    title: "3-minute starter timer",
    tags: ["activation", "low-momentum"],
    minutes: 3,
    steps: [
      "Set a 3-minute timer.",
      "Do the smallest version of the task until timer ends.",
      "When timer ends, either stop (allowed) or extend for 5 minutes."
    ]
  }
];