import type { KeyforgePuzzle } from "../types";

const puzzle: KeyforgePuzzle = {
  "publishedAt": "2026-12-02",
  "difficulty": "Medium",
  "author": "Chix Brocrrp",
  "hints": [
    "Key of Darkness is easier to use if your opponent has no æmber. Can you set that up?",
    "The Vaultkeeper is protecting the opponent's æmber, so you'll need to deal with it before you can steal anything.",
    "Life for a Life requires a sacrifice. Which friendly creature would be most useful to sacrifice?"
  ],
  "solution": {
    "steps": [
      "Play Life for a Life (+1A bonus icon: 0A -> 1A) targeting Seabringer Kekoa.",
      "Kekoa is tagged for destruction and raises the tide. Operative Espion triggers.",
      "Use Seabringer Kekoa to fight The Vaultkeeper (7 power vs 4 power + 1 armor), destroying it.",
      "Kekoa leaves play, satisfying Life for a Life's condition. Life for a Life deals 6 damage to Trawler.",
      "Trawler is destroyed, releasing 4 captured amber to Player 1 (1A -> 5A).",
      "Play Urchin to steal 1A from Player 2 (5A -> 6A, Player 2 -> 1A).",
      "Use Noddy the Thief to steal Player 2's last amber (6A -> 7A, Player 2 -> 0A).",
      "Reap with Silvertooth (+1A: 7A -> 8A).",
      "Play Key of Darkness for 8A (opponent has 0A) and forge the Red Key."
    ],
    "commentary": "Being tagged for destruction does not preclude a creature from being used if another ability allows you to do so. Kekoa's Destroyed effect triggers Operative Espion, allowing you to fight with Kekoa while it is still pending removal. This lets you remove both the Trawler and The Vaultkeeper, freeing up your Shadows creatures to steal the Æmber you need to unlock Key of Darkness and forge your key."
  },
  "spec": {
    "title": "Robbing the Vaultkeeper",
    "author": "Chix Brocrrp",
    "description": "Forge a key this turn.",
    "player1": {
      "houses": [
        "shadows",
        "unfathomable",
        "staralliance"
      ],
      "inPlay": [
        "seabringer-kekoa",
        {
          "card": "operative-espion",
          "upgrades": [
            "detention-coil"
          ]
        },
        "silvertooth",
        "noddy-the-thief"
      ],
      "hand": [
        "life-for-a-life",
        "urchin",
        "key-of-darkness"
      ]
    },
    "player2": {
      "houses": [
        "unfathomable",
        "shadows",
        "sanctum"
      ],
      "amber": 2,
      "inPlay": [
        {
          "card": "trawler",
          "tokens": {
            "amber": 4
          }
        },
        "bad-penny",
        "the-vaultkeeper"
      ]
    }
  }
};

export default puzzle;
