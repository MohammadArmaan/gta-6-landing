/** A short fan-written text thread. Replies move the bond and heat meters. */
export interface MessageBeat {
  from: string;
  text: string;
  replies: { text: string; bond: number; heat: number }[];
}

export const thread: readonly MessageBeat[] = [
  {
    from: "Lucia",
    text: "You up? Brian says there is a quick pickup tonight. Easy money.",
    replies: [
      { text: "Only if we go together ❤️", bond: 12, heat: 8 },
      { text: "Quick is never quick. Stay home 🛋️", bond: 4, heat: -6 },
      { text: "I'll do it solo 😎", bond: -14, heat: 14 },
    ],
  },
  {
    from: "Lucia",
    text: "Cal says the scanner is going crazy. We could still walk away.",
    replies: [
      { text: "We walk. No score is worth you 🫶", bond: 16, heat: -12 },
      { text: "We finish it. Masks on 🎭", bond: 4, heat: 24 },
      { text: "Stop worrying 🙄", bond: -16, heat: 6 },
    ],
  },
  {
    from: "Lucia",
    text: "If this goes right… what do we actually do with it?",
    replies: [
      { text: "A real home. For all of us 🏡", bond: 18, heat: -4 },
      { text: "Boat. Never come back ⛵", bond: 8, heat: 4 },
      { text: "A bigger job 💰", bond: -8, heat: 26 },
    ],
  },
];
