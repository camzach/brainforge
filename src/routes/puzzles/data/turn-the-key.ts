import type { KeyforgePuzzle } from "../types";

const puzzle: KeyforgePuzzle = {
  publishedAt: "2026-12-16",
  author: "Chix Brocrrp",
  difficulty: "Medium",
  hints: [
    "Charette is holding 5 Æmber. Destroying it gives that Æmber to its opponent, but it is protected by Sir Lorcas.",
    "Bonesaw is the only creature that can attack this turn, and it needs a friendly creature to be destroyed first.",
    "When Turnkey leaves play, you choose which key your opponent forges. Think about what each colour does to the Skyborn creatures.",
  ],
  solution: {
    steps: [
      "Play Turnkey, unforging the opponent's blue key. Sir Lorcas loses taunt.",
      "Play Gongoozle (1A) on Turnkey to destroy it. Turnkey's ability makes your opponent forge a key: choose red. Blue gives Sir Lorcas taunt again, and yellow lets Viscount of Aerys stun Bonesaw when it enters play.",
      "Play Bonesaw. A friendly creature was destroyed this turn, so it enters play ready (and not stunned).",
      "Fight Charette with Bonesaw. Charette is destroyed and its 5A goes to you (6A in total).",
    ],
  },
  spec: {
    title: "Turn the Key",
    description: "Retrieve your captured Æmber.",
    player1: {
      houses: ["dis", "brobnar", "untamed"],
      hand: [
        "turnkey",
        "gongoozle",
        "bonesaw",
        "punch",
        "bumpsy",
        "snufflegator",
      ],
    },
    player2: {
      houses: ["dis", "skyborn", "untamed"],
      keys: {
        blue: true,
      },
      inPlay: [
        {
          card: "charette",
          tokens: {
            amber: 5,
          },
        },
        "sir-lorcas",
        "viscount-of-aerys",
      ],
    },
    goal: [
      {
        type: "card",
        player: 2,
        card: "charette",
        location: "discard",
      },
      {
        type: "amber",
        min: 5,
      },
    ],
  },
};

export default puzzle;
