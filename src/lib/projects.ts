export type Project = {
  name: string;
  description: string;
  url: string;
  repo: string;
};

export const projects: Project[] = [
  {
    name: "Bucks",
    description: "A private money journal for tracking spending across accounts and planning a monthly budget.",
    url: "https://bucks-unpu.onrender.com/",
    repo: "https://github.com/rakshitnayak/bucks",
  },
  {
    name: "BLRGo",
    description: "A Bengaluru Metro planner that maps your route and shows where to change trains.",
    url: "https://blrgo.vercel.app/",
    repo: "https://github.com/rakshitnayak/blrgo",
  },
];
