/*
  WANTED BOARD DATA

  type: wanted | offered
  status: open | fulfilled
  images: array of image URLs
*/

export const categories = [

  {
    id: "games",
    name: "Games",

    listings: [
      {
        title: "Looking for a handheld console",
        description: "Looking for an older handheld gaming device in good condition.",

        type: "wanted",
        status: "open",
        date: "2026-12-12",

        images: [
          "assets/console-1.jpg",
          "assets/console-2.jpg"
        ]
      },

      {
        title: "Old games available",
        description: "Some older games available for someone who wants them.",

        type: "offered",
        status: "open",
        date: "2026-12-11",

        images: [
          "assets/games-1.jpg"
        ]
      }
    ]
  },
  {
    id: "vtuber",
    name: "Vtuber",

    listings: [
      {
        title: "Snuffy",
        description: "The one true Raccoon deity",

        type: "wanted",
        status: "open",
        date: "2026-12-25",

        images: [
          "assets/snuffy.png"
        ]
      },
      {
        title: "Essie",
        description: "Cute little sister sheep",

        type: "wanted",
        status: "open",
        date: "2026-12-25",

        images: [
          "assets/essie.png"
        ]
      },
      {
        title: "Laimu",
        description: "Snuffy's GF and my wife",

        type: "wanted",
        status: "open",
        date: "2026-12-25",

        images: [
          "assets/laimu.png"
        ]
      },
      {
        title: "Tob",
        description: "Tomboy friend you fish with",

        type: "wanted",
        status: "open",
        date: "2026-12-25",

        images: [
          "assets/tob.png"
        ]
      }
    ]
  }
];
