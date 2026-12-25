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
    id: "home",
    name: "Home",

    listings: [
      {
        title: "Desk lamp available",
        description: "Extra desk lamp in good condition.",

        type: "offered",
        status: "open",
        date: "2026-12-10",

        images: [
          "assets/lamp.jpg"
        ]
      }
    ]
  },

  {
    id: "art",
    name: "Art",

    listings: [
      {
        title: "Looking for art supplies",
        description: "Interested in spare sketchbooks, pencils, markers, or other art materials.",

        type: "wanted",
        status: "fulfilled",
        date: "2026-12-05",

        images: []
      }
    ]
  },

  {
    id: "vtuber",
    name: "Vtuber",

    listings: [
      {
        title: "Pipkin Pippa",
        description: "This rabbit needs to get it.",

        type: "wanted",
        status: "open",
        date: "2026-12-05",

        images: [
          "https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:vpnk2jcvw56t4jr4xbfeih5y/bafkreicktgiglb72ddcaizbnd2gk7g7kwei574jgldlxql3exbgzaaovwu"
        ]
      }
    ]
  }

];
