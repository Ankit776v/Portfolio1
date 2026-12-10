// Gameshub library. Add an object with a title and platforms, then restart the server.
// Optional: id (keep stable once discussions exist), year, franchise, genre,
// subseries, aliases, image, source, status, release, tagline.
// Platforms are historical native releases, not a promise of current availability.
// Named remakes, collections and same-name editions may have separate year entries.
// Stories and character biographies belong in catalogue.json, not in this list.
// Checked against the source URLs recorded per entry on 2026-10-28.
// Gameshub library. Add an object with a title and platforms, then restart the server.
// Optional: id (keep stable once discussions exist), year, franchise, genre,
// subseries, aliases, image, source, status, release, tagline.
// Platforms are historical native releases, not a promise of current availability.
// Named remakes, collections and same-name editions may have separate year entries.
// Stories and character biographies belong in catalogue.json, not in this list.
// Checked against the source URLs recorded per entry on 2026-10-28.
const mList = [
  {
    id: "god-of-war",
    title: "God of War I",
    year: 2005,
    franchise: "God of War",
    platforms: ["PlayStation 2"]
  },
  {
    id: "god-of-war-2",
    title: "God of War II",
    year: 2008,
    franchise: "God of War",
    platforms: ["PlayStation 2"]
  },
  {
    id: "god-of-war-betrayal",
    title: "God of War: Betrayal",
    year: 2007,
    franchise: "God of War",
    platforms: ["Mobile"]
  },
  {
    id: "playerunknowns-battlegrounds",
    title: "PlayerUnknown's Battlegrounds",
    year: 2017,
    franchise: "PlayerUnknown's Battlegrounds",
    platforms: ["Windows", "Xbox One", "PlayStation 4", "Stadia", "iOS", "Android"]
  },
  {
    id: "prince-of-persia-nes",
    title: "Prince of Persia (1989)",
    year: 1989,
    franchise: "Prince of Persia",
    platforms: ["Apple II", "Amiga", "Atari ST", "Commodore 64", "MS-DOS", "NES", "Game Boy Color", "PlayStation 2", "Xbox", "GameCube"]
  },
  {
    id: "prince-of-persia-2-the-shadow-and-the-flame",
    title: "Prince of Persia 2: The Shadow and the Flame",
    year: 1993,
    franchise: "Prince of Persia",
    platforms: ["PlayStation", "Sega Saturn", "Windows"]
  },
  {
    id: "prince-of-persia-arabian-nights",
    title: "Prince of Persia: Arabian Nights",
    year: 1999,
    franchise: "Prince of Persia",
    platforms: ["PlayStation"]
  },
  {
    id: "prince-of-persia-the-sands-of-time",
    title: "Prince of Persia: The Sands of Time",
    year: 2003,
    franchise: "Prince of Persia",
    platforms: ["GameCube", "PlayStation 2", "Xbox", "Windows"]
  },
  {
    id: "prince-of-persia-warrior-within",
    title: "Prince of Persia: Warrior Within",
    year: 2004,
    franchise: "Prince of Persia",
    platforms: ["GameCube", "PlayStation 2", "Xbox", "Windows"]
  },
  {
    id: "prince-of-persia-the-two-thrones",
    title: "Prince of Persia: The Two Thrones",
    year: 2005,
    franchise: "Prince of Persia",
    platforms: ["GameCube", "PlayStation 2", "Xbox", "Windows"]
  },
  {
    id: "prince-of-persia-revelations",
    title: "Prince of Persia: Revelations",
    year: 2005,
    franchise: "Prince of Persia",
    platforms: ["GameCube", "PlayStation 2", "Xbox", "Windows"]
  },
  {
    id: "battles-of-prince-of-persia",
    title: "Battles of Prince of Persia",
    year: 2005,
    franchise: "Prince of Persia",
    platforms: ["GameCube", "PlayStation 2", "Xbox", "Windows"]
  },
  {
    id: "prince-of-persia-rival-swords",
    title: "Prince of Persia: Rival Swords",
    year: 2007,
    franchise: "Prince of Persia",
    platforms: ["GameCube", "PlayStation 2", "Xbox", "Windows"]
  },
  {
    id: "prince-of-persia-classic",
    title: "Prince of Persia Classic",
    year: 2007,
    franchise: "Prince of Persia",
    platforms: ["PlayStation 3", "Xbox 360", "Windows"]
  },
  {
    id: "prince-of-persia-2008",
    title: "Prince of Persia (2008)",
    year: 2008,
    franchise: "Prince of Persia",
    platforms: ["PlayStation 3", "Xbox 360", "Windows"]
  },
  {
    id: "prince-of-persia-the-fallen-king",
    title: "Prince of Persia: The Fallen King",
    year: 2008,
    franchise: "Prince of Persia",
    platforms: ["Nintendo DS"]
  },
  {
    id: "prince-of-persia-epilogue",
    title: "Prince of Persia: Epilogue",
    year: 2008,
    franchise: "Prince of Persia",
    platforms: ["Nintendo DS"]
  },
  {
    id: "prince-of-persia-the-forgotten-sands",
    title: "Prince of Persia: The Forgotten Sands",
    year: 2010,
    franchise: "Prince of Persia",
    platforms: ["PlayStation 3", "Xbox 360", "Windows"]
  },
  {
    id: "prince-of-persia-the-lost-crown",
    title: "Prince of Persia: The Lost Crown",
    year: 2024,
    franchise: "Prince of Persia",
    platforms: ["PlayStation 5", "Xbox Series X/S", "Windows"]
  },
  {
    id: "the-rogue-prince-of-persia",
    title: "The Rogue Prince of Persia",
    year: 2024,
    franchise: "Prince of Persia",
    platforms: ["PlayStation 5", "Xbox Series X/S", "Windows"]
  },
  {
    id: "resident-evil",
    title: "Resident Evil",
    year: 1996,
    franchise: "Resident Evil",
    platforms: ["PlayStation", "Sega Saturn", "Windows", "Nintendo GameCube", "PlayStation 3", "Xbox 360", "iOS", "Android"]
  },
  {
    id: "resident-evil-2",
    title: "Resident Evil 2",
    year: 1998,
    franchise: "Resident Evil",
    platforms: ["PlayStation", "Windows", "Nintendo 64", "GameCube", "PlayStation 3", "Xbox 360", "iOS", "Android"]
  },
  {
    id: "resident-evil-3",
    title: "Resident Evil 3: Nemesis",
    year: 2000,
    franchise: "Resident Evil",
    platforms: ["PlayStation", "Windows", "GameCube", "PlayStation 3", "Xbox 360"]
  },
  {
    id: "resident-evil-code-veronica",
    title: "Resident Evil Code: Veronica",
    year: 2000,
    franchise: "Resident Evil",
    platforms: ["Dreamcast", "PlayStation 2", "GameCube", "PlayStation 3", "Xbox 360"]
  },
  {
    id: "resident-evil-zero",
    title: "Resident Evil Zero",
    year: 2000,
    franchise: "Resident Evil",
    platforms: ["GameCube", "Wii", "PlayStation 3", "Xbox 360"]
  },
  {
    id: "resident-evil-4",
    title: "Resident Evil 4",
    year: 2005,
    franchise: "Resident Evil",
    platforms: ["GameCube", "PlayStation 2", "Windows", "Wii", "PlayStation 3", "Xbox 360", "PlayStation 4", "Xbox One", "Nintendo Switch"]
  },
  {
    id: "resident-evil-9-requiem",
    title: "Resident Evil 9: Requiem",
    year: 2023,
    franchise: "Resident Evil",
    platforms: ["PlayStation 5", "Xbox Series X/S", "Windows"]
  },
  {
    id: "power-rangers-zeo-full-tilt-battle-pinball",
    title: "Power Rangers Zeo: Full Tilt Battle Pinball",
    year: 1996,
    franchise: "Power Rangers",
    genre: "Pinball",
    platforms: ["Game Boy"]
  },
  {
    id: "power-rangers-zeo-vs-the-machine-empire",
    title: "Power Rangers Zeo vs. The Machine Empire",
    year: 1996,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Game Boy"]
  },
  {
    id: "power-rangers-lightspeed-rescue",
    title: "Power Rangers Lightspeed Rescue",
    year: 2000,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Game Boy Color"]
  },
  {
    id: "power-rangers-time-force",
    title: "Power Rangers Time Force",
    year: 2001,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Game Boy Color"]
  },
  {
    id: "power-rangers-wild-force",
    title: "Power Rangers Wild Force",
    year: 2002,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Game Boy Advance"]
  },
  {
    id: "power-rangers-ninja-storm",
    title: "Power Rangers Ninja Storm",
    year: 2003,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Game Boy Advance"]
  },
  {
    id: "power-rangers-dino-thunder",
    title: "Power Rangers Dino Thunder",
    year: 2004,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Game Boy Advance"]
  },
  {
    id: "power-rangers-spd",
    title: "Power Rangers S.P.D.",
    year: 2005,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Game Boy Advance"]
  },
  {
    id: "power-rangers-super-legends",
    title: "Power Rangers Super Legends",
    year: 2007,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Nintendo DS"]
  },
  {
    id: "power-rangers-samurai",
    title: "Power Rangers Samurai",
    year: 2011,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Nintendo DS"]
  },
  {
    id: "power-rangers-super-samurai",
    title: "Power Rangers Super Samurai",
    year: 2012,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Nintendo DS"]
  },
  {
    id: "power-rangers-mega-force",
    title: "Power Rangers Mega Force",
    year: 2014,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Nintendo 3DS"]
  },
  {
    id: "power-rangers-super-mega-force",
    title: "Power Rangers Super Mega Force",
    year: 2014,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Nintendo 3DS"]
  },
  {
    id: "power-rangers-dash",
    title: "Power Rangers Dash",
    year: 2015,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["iOS", "Android"]
  },
  {
    id: "power-rangers-unite",
    title: "Power Rangers Unite",
    year: 2015,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Nintendo Switch"]
  },
  {
    id: "power-rangers-dino-charge-rumble",
    title: "Power Rangers Dino Charge Rumble",
    year: 2015,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["Nintendo 3DS"]
  },
  {
    id: "mighty-morphin-power-rangers-mega-battle",
    title: "Mighty Morphin Power Rangers: Mega Battle",
    year: 2017,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["PlayStation 4", "Xbox One"]
  },
  {
    id: "power-rangers-legacy-wars",
    title: "Power Rangers: Legacy Wars",
    year: 2017,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["PlayStation 4", "Xbox One"]
  },
  {
    id: "power-rangers-all-stars",
    title: "Power Rangers: All Stars",
    year: 2018,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["PlayStation 4", "Xbox One", "Nintendo Switch", "PC"]
  },
  {
    id: "power-rangers-battle-for-the-grid",
    title: "Power Rangers: Battle for the Grid",
    year: 2019,
    franchise: "Power Rangers",
    genre: "Fighting",
    platforms: ["PlayStation 4", "Xbox One", "Nintendo Switch", "PC"]
  },
  {
    id: "power-rangers-morphin-legends",
    title: "Power Rangers Morphin Legends",
    year: 2020,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["PlayStation 4", "Xbox One", "Nintendo Switch", "PC"]
  },
  {
    id: "power-rangers-mighty-force",
    title: "Power Rangers Mighty Force",
    year: 2020,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["PlayStation 4", "Xbox One", "Nintendo Switch", "PC"]
  },
  {
    id: "mighty-morphin-power-rangers-ritas-rewind",
    title: "Mighty Morphin Power Rangers: Rita's Rewind",
    year: 2020,
    franchise: "Power Rangers",
    genre: "Action",
    platforms: ["PlayStation 4", "Xbox One", "Nintendo Switch", "PC"]
  },
  {
    id: "mario-3d-land",
    title: "Super Mario 3D Land",
    year: 2011,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo 3DS"]
  },
  {
    id: "super-mario-64",
    title: "Super Mario 64",
    year: 1996,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo 64"]
  },
  {
    id: "mario-3d-world-2021",
    title: "Super Mario 3D World + Bowser's Fury",
    year: 2021,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"]
  },
  {
    id: "super-mario-bros",
    title: "Super Mario Bros.",
    year: 1985,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Entertainment System"]
  },
  {
    id: "mario-odyssey",
    title: "Super Mario Odyssey",
    year: 2017,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"]
  },
  {
    id: "portal",
    title: "Portal",
    year: 2007,
    franchise: "Portal",
    genre: "Puzzle",
    platforms: ["Windows", "macOS", "Linux", "Xbox 360", "PlayStation 3", "Android", "Nintendo Switch"]
  },
  {
    id: "portal-2",
    title: "Portal 2",
    year: 2011,
    franchise: "Portal",
    genre: "Puzzle",
    platforms: ["Windows", "macOS", "Linux", "Xbox 360", "PlayStation 3", "Nintendo Switch"]
  },
  {
    id: "half-life-2",
    title: "Half-Life 2",
    year: 2004,
    franchise: "Half-Life",
    genre: "Action",
    platforms: ["Windows", "macOS", "Linux", "Xbox", "Xbox 360", "PlayStation 3", "Android"]
  },
  {
    id: "donkey-kong-1981",
    title: "Donkey Kong",
    year: 1981,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Arcade", "Nintendo Entertainment System", "Atari 2600", "ColecoVision", "Intellivision", "Commodore 64", "MSX", "ZX Spectrum", "Amstrad CPC"],
    subseries: "Early arcade games",
    source: "https://en.wikipedia.org/wiki/List_of_video_games_featuring_Mario"
  },
  {
    id: "donkey-kong-jr-1982",
    title: "Donkey Kong Jr.",
    year: 1982,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Arcade", "Nintendo Entertainment System", "Atari 2600", "ColecoVision", "Intellivision"],
    subseries: "Early arcade games",
    source: "https://en.wikipedia.org/wiki/List_of_video_games_featuring_Mario"
  },
  {
    id: "mario-bros-1983",
    title: "Mario Bros.",
    year: 1983,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Arcade", "Game & Watch"],
    subseries: "Mario Bros. series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-bombs-away-1983",
    title: "Mario's Bombs Away",
    year: 1983,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Game & Watch"],
    subseries: "LCD handhelds",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-cement-factory-1983",
    title: "Mario's Cement Factory",
    year: 1983,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Game & Watch"],
    subseries: "LCD handhelds",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "donkey-kong-hockey-1984",
    title: "Donkey Kong Hockey",
    year: 1984,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Game & Watch"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "golf-1984",
    title: "Golf",
    year: 1984,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo Entertainment System"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-bros-special-1984",
    title: "Mario Bros. Special",
    year: 1984,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Japanese home computers"],
    subseries: "Mario Bros. series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "pinball-1984",
    title: "Pinball",
    year: 1984,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Nintendo Entertainment System"],
    subseries: "Pinball",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "punch-ball-mario-bros-1984",
    title: "Punch Ball Mario Bros.",
    year: 1984,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Japanese home computers"],
    subseries: "Mario Bros. series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "stroke-match-golf-1984",
    title: "Stroke & Match Golf",
    year: 1984,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo VS. System"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "vs-pinball-1984",
    title: "VS. Pinball",
    year: 1984,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Nintendo VS. System"],
    subseries: "Pinball",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "vs-wrecking-crew-1984",
    title: "VS. Wrecking Crew",
    year: 1984,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo VS. System"],
    subseries: "Wrecking Crew series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-1985",
    title: "Super Mario Bros.",
    year: 1985,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Entertainment System"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "wrecking-crew-1985",
    title: "Wrecking Crew",
    year: 1985,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo Entertainment System"],
    subseries: "Wrecking Crew series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "all-night-nippon-super-mario-bros-1986",
    title: "All Night Nippon: Super Mario Bros.",
    year: 1986,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Famicom Disk System"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "i-am-a-teacher-super-mario-sweater-1986",
    title: "I am a teacher: Super Mario Sweater",
    year: 1986,
    franchise: "Mario",
    genre: "Creative",
    platforms: ["Famicom Disk System"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-1986",
    title: "Super Mario Bros.",
    year: 1986,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Game & Watch"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-special-1986",
    title: "Super Mario Bros. Special",
    year: 1986,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Japanese home computers"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-the-lost-levels-1986",
    title: "Super Mario Bros.: The Lost Levels",
    year: 1986,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Famicom Disk System"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "vs-super-mario-bros-1986",
    title: "VS. Super Mario Bros.",
    year: 1986,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo VS. System"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "famicom-grand-prix-f1-race-1987",
    title: "Famicom Grand Prix: F1 Race",
    year: 1987,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Famicom Disk System"],
    subseries: "Famicom Grand Prix series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "golf-japan-course-1987",
    title: "Golf: Japan Course",
    year: 1987,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Famicom Disk System"],
    subseries: "Mario Golf series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "golf-japan-course-champions-course-1987",
    title: "Golf: Japan Course (Champions' Course)",
    year: 1987,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Famicom Disk System"],
    subseries: "Mario Golf series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "golf-japan-course-professional-course-1987",
    title: "Golf: Japan Course (Professional Course)",
    year: 1987,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Famicom Disk System"],
    subseries: "Mario Golf series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "golf-us-course-1987",
    title: "Golf: US Course",
    year: 1987,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Famicom Disk System"],
    subseries: "Mario Golf series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "famicom-grand-prix-ii-3d-hot-rally-1988",
    title: "Famicom Grand Prix II: 3D Hot Rally",
    year: 1988,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Famicom Disk System"],
    subseries: "Famicom Grand Prix series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-bros-returns-1988",
    title: "Mario Bros. Returns",
    year: 1988,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Famicom Disk System"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-2-1988",
    title: "Super Mario Bros. 2",
    year: 1988,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Entertainment System"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-3-1988",
    title: "Super Mario Bros. 3",
    year: 1988,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Entertainment System"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "baseball-1989",
    title: "Baseball",
    year: 1989,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Game Boy"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "golf-1989",
    title: "Golf",
    year: 1989,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Game Boy"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-1989",
    title: "Super Mario Bros.",
    year: 1989,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nelsonic Game Watch"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-land-1989",
    title: "Super Mario Land",
    year: 1989,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Game Boy"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "dr-mario-1990",
    title: "Dr. Mario",
    year: 1990,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo Entertainment System", "Game Boy"],
    subseries: "Dr. Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-3-1990",
    title: "Super Mario Bros. 3",
    year: 1990,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nelsonic Game Watch"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-world-1990",
    title: "Super Mario World",
    year: 1990,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Super Nintendo"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "vs-dr-mario-1990",
    title: "VS. Dr. Mario",
    year: 1990,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo VS. System"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "guru-guru-mario-1991",
    title: "Guru Guru Mario",
    year: 1991,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-roulette-1991",
    title: "Mario Roulette",
    year: 1991,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-teaches-typing-1991",
    title: "Mario Teaches Typing",
    year: 1991,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["MS-DOS"],
    subseries: "Mario Teaches Typing series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-world-1991",
    title: "Mario World",
    year: 1991,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-no-daiboken-1991",
    title: "Mario no Daibōken",
    year: 1991,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-the-juggler-1991",
    title: "Mario the Juggler",
    year: 1991,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Game & Watch"],
    subseries: "LCD handhelds",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "nes-open-tournament-golf-1991",
    title: "NES Open Tournament Golf",
    year: 1991,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo Entertainment System"],
    subseries: "Mario Golf series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "piccadilly-circus-super-mario-bros-3-1991",
    title: "Piccadilly Circus: Super Mario Bros. 3",
    year: 1991,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-print-world-1991",
    title: "Super Mario Bros. Print World",
    year: 1991,
    franchise: "Mario",
    genre: "Creative",
    platforms: ["MS-DOS"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-world-1991",
    title: "Super Mario World",
    year: 1991,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nelsonic Game Watch"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-paint-1992",
    title: "Mario Paint",
    year: 1992,
    franchise: "Mario",
    genre: "Creative",
    platforms: ["Super Nintendo"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-is-missing-1992",
    title: "Mario is Missing!",
    year: 1992,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["MS-DOS"],
    subseries: "Mario Discovery Series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "pika-pika-mario-1992",
    title: "Pika Pika Mario",
    year: 1992,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-1992",
    title: "Super Mario Bros.",
    year: 1992,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Pinball",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-friends-when-i-grow-up-1992",
    title: "Super Mario Bros. & Friends: When I Grow Up",
    year: 1992,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["MS-DOS"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-3-1992",
    title: "Super Mario Bros. 3",
    year: 1992,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-mushroom-world-1992",
    title: "Super Mario Bros. Mushroom World",
    year: 1992,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Pinball",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-kart-1992",
    title: "Super Mario Kart",
    year: 1992,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Super Nintendo"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-land-2-6-golden-coins-1992",
    title: "Super Mario Land 2 - 6 Golden Coins",
    year: 1992,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Game Boy"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-world-1992",
    title: "Super Mario World",
    year: 1992,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "terebi-denwa-super-mario-world-1992",
    title: "Terebi Denwa: Super Mario World",
    year: 1992,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "bubu-mario-1993",
    title: "Būbū Mario",
    year: 1993,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-wario-1993",
    title: "Mario & Wario",
    year: 1993,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Super Nintendo"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-buster-1993",
    title: "Mario Buster",
    year: 1993,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-undokai-1993",
    title: "Mario Undōkai",
    year: 1993,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-is-missing-1993",
    title: "Mario is Missing!",
    year: 1993,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["Super Nintendo", "Nintendo Entertainment System"],
    subseries: "Mario Discovery Series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-early-years-fun-with-letters-1993",
    title: "Mario's Early Years! Fun with Letters",
    year: 1993,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["MS-DOS", "Super Nintendo"],
    subseries: "Mario Discovery Series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-time-machine-1993",
    title: "Mario's Time Machine",
    year: 1993,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["MS-DOS", "Super Nintendo"],
    subseries: "Mario Discovery Series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-all-stars-1993",
    title: "Super Mario All-Stars",
    year: 1993,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Super Nintendo"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-world-1993",
    title: "Super Mario World",
    year: 1993,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-world-balloon-vending-machine-1993",
    title: "Super Mario World (balloon vending machine)",
    year: 1993,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-world-popcorn-1993",
    title: "Super Mario World Popcorn",
    year: 1993,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "go-go-mario-circuit-1994",
    title: "Go! Go! Mario Circuit",
    year: 1994,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "hotel-mario-1994",
    title: "Hotel Mario",
    year: 1994,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Philips CD-i"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "janken-fukubiki-super-mario-world-1994",
    title: "Janken Fukubiki: Super Mario World",
    year: 1994,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-teaches-typing-enhanced-cd-rom-1994",
    title: "Mario Teaches Typing Enhanced CD-ROM",
    year: 1994,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["PC (CD-ROM)"],
    subseries: "Ports",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-is-missing-cd-rom-deluxe-1994",
    title: "Mario is Missing! CD-ROM Deluxe",
    year: 1994,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["PC (CD-ROM)"],
    subseries: "Ports",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-early-years-fun-with-numbers-1994",
    title: "Mario's Early Years! Fun with Numbers",
    year: 1994,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["MS-DOS", "Super Nintendo"],
    subseries: "Mario Discovery Series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-early-years-preschool-fun-1994",
    title: "Mario's Early Years! Preschool Fun",
    year: 1994,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["MS-DOS", "Super Nintendo"],
    subseries: "Mario Discovery Series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-time-machine-1994",
    title: "Mario's Time Machine",
    year: 1994,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["Nintendo Entertainment System"],
    subseries: "Mario Discovery Series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-time-machine-deluxe-1994",
    title: "Mario's Time Machine Deluxe",
    year: 1994,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["PC (CD-ROM)"],
    subseries: "Ports",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-all-stars-super-mario-world-1994",
    title: "Super Mario All-Stars + Super Mario World",
    year: 1994,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Super Nintendo"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-kart-doki-doki-race-1994",
    title: "Super Mario Kart: Doki Doki Race",
    year: 1994,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "tetris-dr-mario-1994",
    title: "Tetris & Dr. Mario",
    year: 1994,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Super Nintendo"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "wario-land-super-mario-land-3-1994",
    title: "Wario Land: Super Mario Land 3",
    year: 1994,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Game Boy"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-bowl-1995",
    title: "Mario Bowl",
    year: 1995,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-clash-1995",
    title: "Mario Clash",
    year: 1995,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Virtual Boy"],
    subseries: "Mario Bros. series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-early-years-cd-rom-collection-1995",
    title: "Mario's Early Years! CD-ROM Collection",
    year: 1995,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["MS-DOS"],
    subseries: "Ports",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-game-gallery-1995",
    title: "Mario's Game Gallery",
    year: 1995,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["MS-DOS"],
    subseries: "Other games",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-picross-1995",
    title: "Mario's Picross",
    year: 1995,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Game Boy"],
    subseries: "Picross series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-super-picross-1995",
    title: "Mario's Super Picross",
    year: 1995,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Super Nintendo"],
    subseries: "Picross series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-tennis-1995",
    title: "Mario's Tennis",
    year: 1995,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Virtual Boy"],
    subseries: "Mario Tennis series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-world-2-yoshi-s-island-1995",
    title: "Super Mario World 2: Yoshi's Island",
    year: 1995,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Super Nintendo"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "bs-super-mario-usa-1996",
    title: "BS Super Mario USA",
    year: 1996,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Super Nintendo"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "easy-racer-1996",
    title: "Easy Racer",
    year: 1996,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Super Nintendo"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-64-1996",
    title: "Mario Kart 64",
    year: 1996,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Nintendo 64", "Arcade"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-teaches-typing-2-1996",
    title: "Mario Teaches Typing 2",
    year: 1996,
    franchise: "Mario",
    genre: "Educational",
    platforms: ["MS-DOS"],
    subseries: "Mario Teaches Typing series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-no-medal-island-1996",
    title: "Mario no Medal Island",
    year: 1996,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "picross-2-1996",
    title: "Picross 2",
    year: 1996,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Game Boy"],
    subseries: "Picross series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-64-1996",
    title: "Super Mario 64",
    year: 1996,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo 64"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-attack-1996",
    title: "Super Mario Attack",
    year: 1996,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-rpg-legend-of-the-seven-stars-1996",
    title: "Super Mario RPG: Legend of the Seven Stars",
    year: 1996,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Super Nintendo"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "bs-super-mario-collection-1997",
    title: "BS Super Mario Collection",
    year: 1997,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Super Nintendo"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "excitebike-bun-bun-mario-battle-1997",
    title: "Excitebike: Bun Bun Mario Battle",
    year: 1997,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Super Nintendo"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "game-watch-gallery-1997",
    title: "Game & Watch Gallery",
    year: 1997,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Game Boy"],
    subseries: "Game & Watch Gallery series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "game-watch-gallery-2-1997",
    title: "Game & Watch Gallery 2",
    year: 1997,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Game Boy"],
    subseries: "Game & Watch Gallery series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-64-1997",
    title: "Super Mario 64",
    year: 1997,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-collection-screen-saver-1997",
    title: "Super Mario Collection Screen Saver",
    year: 1997,
    franchise: "Mario",
    genre: "Creative",
    platforms: ["Windows"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-1998",
    title: "Mario Party",
    year: 1998,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Nintendo 64"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-no-photopi-1998",
    title: "Mario no Photopi",
    year: 1998,
    franchise: "Mario",
    genre: "Creative",
    platforms: ["Nintendo 64"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-s-fundamentals-1998",
    title: "Mario's FUNdamentals",
    year: 1998,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Windows"],
    subseries: "Other games",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "wrecking-crew-98-1998",
    title: "Wrecking Crew '98",
    year: 1998,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Super Nintendo"],
    subseries: "Wrecking Crew series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "game-watch-gallery-3-1999",
    title: "Game & Watch Gallery 3",
    year: 1999,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Game Boy Color"],
    subseries: "Game & Watch Gallery series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-artist-paint-studio-1999",
    title: "Mario Artist: Paint Studio",
    year: 1999,
    franchise: "Mario",
    genre: "Creative",
    platforms: ["Nintendo 64DD"],
    subseries: "Mario Artist series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-golf-1999",
    title: "Mario Golf",
    year: 1999,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo 64", "Game Boy Color"],
    subseries: "Mario Golf series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-2-1999",
    title: "Mario Party 2",
    year: 1999,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Nintendo 64"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-deluxe-1999",
    title: "Super Mario Bros. Deluxe",
    year: 1999,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Game Boy Color"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-smash-bros-1999",
    title: "Super Smash Bros.",
    year: 1999,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Nintendo 64"],
    subseries: "Super Smash Bros. series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-artist-communication-kit-2000",
    title: "Mario Artist: Communication Kit",
    year: 2000,
    franchise: "Mario",
    genre: "Creative",
    platforms: ["Nintendo 64DD"],
    subseries: "Mario Artist series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-artist-polygon-studio-2000",
    title: "Mario Artist: Polygon Studio",
    year: 2000,
    franchise: "Mario",
    genre: "Creative",
    platforms: ["Nintendo 64DD"],
    subseries: "Mario Artist series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-artist-talent-studio-2000",
    title: "Mario Artist: Talent Studio",
    year: 2000,
    franchise: "Mario",
    genre: "Creative",
    platforms: ["Nintendo 64DD"],
    subseries: "Mario Artist series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-3-2000",
    title: "Mario Party 3",
    year: 2000,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Nintendo 64"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-tennis-2000",
    title: "Mario Tennis",
    year: 2000,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo 64", "Game Boy Color"],
    subseries: "Mario Tennis series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "paper-mario-2000",
    title: "Paper Mario",
    year: 2000,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Nintendo 64"],
    subseries: "Paper Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "dr-mario-64-2001",
    title: "Dr. Mario 64",
    year: 2001,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo 64"],
    subseries: "Dr. Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "luigi-s-mansion-2001",
    title: "Luigi's Mansion",
    year: 2001,
    franchise: "Mario",
    genre: "Adventure",
    platforms: ["GameCube"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-family-2001",
    title: "Mario Family",
    year: 2001,
    franchise: "Mario",
    genre: "Creative",
    platforms: ["Game Boy Color"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-super-circuit-2001",
    title: "Mario Kart: Super Circuit",
    year: 2001,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Game Boy Advance"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mobile-golf-2001",
    title: "Mobile Golf",
    year: 2001,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Game Boy Color"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-advance-2001",
    title: "Super Mario Advance",
    year: 2001,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Game Boy Advance"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-world-super-mario-advance-2-2001",
    title: "Super Mario World: Super Mario Advance 2",
    year: 2001,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Game Boy Advance"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-smash-bros-melee-2001",
    title: "Super Smash Bros. Melee",
    year: 2001,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["GameCube"],
    subseries: "Super Smash Bros. series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "game-watch-gallery-4-2002",
    title: "Game & Watch Gallery 4",
    year: 2002,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Game Boy Advance"],
    subseries: "Game & Watch Gallery series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-4-2002",
    title: "Mario Party 4",
    year: 2002,
    franchise: "Mario",
    genre: "Party",
    platforms: ["GameCube"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-sunshine-2002",
    title: "Super Mario Sunshine",
    year: 2002,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["GameCube"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "yoshi-s-island-super-mario-advance-3-2002",
    title: "Yoshi's Island: Super Mario Advance 3",
    year: 2002,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Game Boy Advance"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "dokidoki-mario-chance-2003",
    title: "Dokidoki Mario Chance!",
    year: 2003,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-luigi-superstar-saga-2003",
    title: "Mario & Luigi: Superstar Saga",
    year: 2003,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Game Boy Advance"],
    subseries: "Mario & Luigi series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-golf-toadstool-tour-2003",
    title: "Mario Golf: Toadstool Tour",
    year: 2003,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["GameCube"],
    subseries: "Mario Golf series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-double-dash-2003",
    title: "Mario Kart: Double Dash!!",
    year: 2003,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["GameCube"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-5-2003",
    title: "Mario Party 5",
    year: 2003,
    franchise: "Mario",
    genre: "Party",
    platforms: ["GameCube"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-e-2003",
    title: "Mario Party-e",
    year: 2003,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Game Boy Advance"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-advance-4-super-mario-bros-3-2003",
    title: "Super Mario Advance 4: Super Mario Bros. 3",
    year: 2003,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Game Boy Advance"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-fushigi-no-janjan-land-2003",
    title: "Super Mario Fushigi no Janjan Land",
    year: 2003,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "donkey-kong-donkey-kong-junior-mario-bros-2004",
    title: "Donkey Kong/Donkey Kong Junior/Mario Bros",
    year: 2004,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Arcade"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-golf-advance-tour-2004",
    title: "Mario Golf: Advance Tour",
    year: 2004,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Game Boy Advance"],
    subseries: "Mario Golf series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-6-2004",
    title: "Mario Party 6",
    year: 2004,
    franchise: "Mario",
    genre: "Party",
    platforms: ["GameCube"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-pinball-land-2004",
    title: "Mario Pinball Land",
    year: 2004,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Game Boy Advance"],
    subseries: "Pinball",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-power-tennis-2004",
    title: "Mario Power Tennis",
    year: 2004,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["GameCube"],
    subseries: "Mario Tennis series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-vs-donkey-kong-2004",
    title: "Mario vs. Donkey Kong",
    year: 2004,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Game Boy Advance"],
    subseries: "Mario vs. Donkey Kong series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "paper-mario-the-thousand-year-door-2004",
    title: "Paper Mario: The Thousand-Year Door",
    year: 2004,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["GameCube"],
    subseries: "Paper Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-64-ds-2004",
    title: "Super Mario 64 DS",
    year: 2004,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo DS"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-fushigi-no-korokoro-party-2004",
    title: "Super Mario Fushigi no Korokoro Party",
    year: 2004,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "dance-dance-revolution-mario-mix-2005",
    title: "Dance Dance Revolution: Mario Mix",
    year: 2005,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["GameCube"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "dr-mario-puzzle-league-2005",
    title: "Dr. Mario & Puzzle League",
    year: 2005,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Game Boy Advance"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-luigi-partners-in-time-2005",
    title: "Mario & Luigi: Partners in Time",
    year: 2005,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Nintendo DS"],
    subseries: "Mario & Luigi series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-arcade-gp-2005",
    title: "Mario Kart Arcade GP",
    year: 2005,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-ds-2005",
    title: "Mario Kart DS",
    year: 2005,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Nintendo DS"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-7-2005",
    title: "Mario Party 7",
    year: 2005,
    franchise: "Mario",
    genre: "Party",
    platforms: ["GameCube"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-advance-2005",
    title: "Mario Party Advance",
    year: 2005,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Game Boy Advance"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-superstar-baseball-2005",
    title: "Mario Superstar Baseball",
    year: 2005,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["GameCube"],
    subseries: "Super Mario Stadium series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-tennis-power-tour-2005",
    title: "Mario Tennis: Power Tour",
    year: 2005,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Game Boy Advance"],
    subseries: "Mario Tennis series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-fushigi-no-korokoro-party-2-2005",
    title: "Super Mario Fushigi no Korokoro Party 2",
    year: 2005,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-strikers-2005",
    title: "Super Mario Strikers",
    year: 2005,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["GameCube"],
    subseries: "Mario Strikers series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-princess-peach-2005",
    title: "Super Princess Peach",
    year: 2005,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo DS"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-hoops-3-on-3-2006",
    title: "Mario Hoops 3-on-3",
    year: 2006,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo DS"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-vs-donkey-kong-2-march-of-the-minis-2006",
    title: "Mario vs. Donkey Kong 2: March of the Minis",
    year: 2006,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo DS"],
    subseries: "Mario vs. Donkey Kong series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "new-super-mario-bros-2006",
    title: "New Super Mario Bros.",
    year: 2006,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo DS"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "itadaki-street-ds-2007",
    title: "Itadaki Street DS",
    year: 2007,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Nintendo DS"],
    subseries: "Itadaki Street series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-sonic-at-the-olympic-games-2007",
    title: "Mario & Sonic at the Olympic Games",
    year: 2007,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Wii"],
    subseries: "Mario & Sonic series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-arcade-gp-2-2007",
    title: "Mario Kart Arcade GP 2",
    year: 2007,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-8-2007",
    title: "Mario Party 8",
    year: 2007,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Wii"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-ds-2007",
    title: "Mario Party DS",
    year: 2007,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Nintendo DS"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-strikers-charged-2007",
    title: "Mario Strikers Charged",
    year: 2007,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Wii"],
    subseries: "Mario Strikers series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-galaxy-2007",
    title: "Super Mario Galaxy",
    year: 2007,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Wii"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-paper-mario-2007",
    title: "Super Paper Mario",
    year: 2007,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Wii"],
    subseries: "Paper Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "dr-mario-express-2008",
    title: "Dr. Mario Express",
    year: 2008,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo DSi"],
    subseries: "Dr. Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "dr-mario-online-rx-2008",
    title: "Dr. Mario Online Rx",
    year: 2008,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Wii"],
    subseries: "Dr. Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-sonic-at-the-olympic-games-2008",
    title: "Mario & Sonic at the Olympic Games",
    year: 2008,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Nintendo DS"],
    subseries: "Mario & Sonic series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-wii-2008",
    title: "Mario Kart Wii",
    year: 2008,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Wii"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-super-sluggers-2008",
    title: "Mario Super Sluggers",
    year: 2008,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Wii"],
    subseries: "Super Mario Stadium series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-smash-bros-brawl-2008",
    title: "Super Smash Bros. Brawl",
    year: 2008,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Wii"],
    subseries: "Super Smash Bros. series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-luigi-bowser-s-inside-story-2009",
    title: "Mario & Luigi: Bowser's Inside Story",
    year: 2009,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Nintendo DS"],
    subseries: "Mario & Luigi series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-sonic-at-the-olympic-winter-games-2009",
    title: "Mario & Sonic at the Olympic Winter Games",
    year: 2009,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Wii", "Nintendo DS"],
    subseries: "Mario & Sonic series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-calculator-2009",
    title: "Mario Calculator",
    year: 2009,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Nintendo DSi"],
    subseries: "DSiWare applications",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-clock-2009",
    title: "Mario Clock",
    year: 2009,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Nintendo DSi"],
    subseries: "DSiWare applications",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-fushigi-no-korokoro-catcher-2009",
    title: "Mario Party Fushigi no Korokoro Catcher",
    year: 2009,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-vs-donkey-kong-minis-march-again-2009",
    title: "Mario vs. Donkey Kong: Minis March Again!",
    year: 2009,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo DSi"],
    subseries: "Mario vs. Donkey Kong series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "new-play-control-mario-power-tennis-2009",
    title: "New Play Control! Mario Power Tennis",
    year: 2009,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Wii"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "new-super-mario-bros-wii-2009",
    title: "New Super Mario Bros. Wii",
    year: 2009,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Wii"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "25th-anniversary-super-mario-bros-2010",
    title: "25th Anniversary SUPER MARIO BROS.",
    year: 2010,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Wii"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-sports-mix-2010",
    title: "Mario Sports Mix",
    year: 2010,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Wii"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-vs-donkey-kong-mini-land-mayhem-2010",
    title: "Mario vs. Donkey Kong: Mini-Land Mayhem!",
    year: 2010,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo DS"],
    subseries: "Mario vs. Donkey Kong series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-all-stars-limited-edition-2010",
    title: "Super Mario All-Stars Limited Edition",
    year: 2010,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Wii"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-galaxy-2-2010",
    title: "Super Mario Galaxy 2",
    year: 2010,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Wii"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "fortune-street-2011",
    title: "Fortune Street",
    year: 2011,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Wii"],
    subseries: "Itadaki Street series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-sonic-at-the-london-2012-olympic-games-2011",
    title: "Mario & Sonic at the London 2012 Olympic Games",
    year: 2011,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Wii"],
    subseries: "Mario & Sonic series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-7-2011",
    title: "Mario Kart 7",
    year: 2011,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Nintendo 3DS"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "new-super-mario-bros-wii-coin-world-2011",
    title: "New Super Mario Bros. Wii Coin World",
    year: 2011,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-3d-land-2011",
    title: "Super Mario 3D Land",
    year: 2011,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo 3DS"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "club-nintendo-picross-2012",
    title: "Club Nintendo Picross",
    year: 2012,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo 3DS"],
    subseries: "Picross series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-sonic-at-the-london-2012-olympic-games-2012",
    title: "Mario & Sonic at the London 2012 Olympic Games",
    year: 2012,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Nintendo 3DS"],
    subseries: "Mario & Sonic series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-9-2012",
    title: "Mario Party 9",
    year: 2012,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Wii"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-kurukuru-carnival-2012",
    title: "Mario Party Kurukuru Carnival",
    year: 2012,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-tennis-open-2012",
    title: "Mario Tennis Open",
    year: 2012,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo 3DS"],
    subseries: "Mario Tennis series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "new-super-mario-bros-2-2012",
    title: "New Super Mario Bros. 2",
    year: 2012,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo 3DS"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "new-super-mario-bros-u-2012",
    title: "New Super Mario Bros. U",
    year: 2012,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Wii U"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "paper-mario-sticker-star-2012",
    title: "Paper Mario: Sticker Star",
    year: 2012,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Nintendo 3DS"],
    subseries: "Paper Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "dr-luigi-2013",
    title: "Dr. Luigi",
    year: 2013,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Wii U"],
    subseries: "Dr. Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "luigi-s-mansion-dark-moon-2013",
    title: "Luigi's Mansion: Dark Moon",
    year: 2013,
    franchise: "Mario",
    genre: "Adventure",
    platforms: ["Nintendo 3DS"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-luigi-dream-team-2013",
    title: "Mario & Luigi: Dream Team",
    year: 2013,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Nintendo 3DS"],
    subseries: "Mario & Luigi series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-sonic-at-the-sochi-2014-olympic-winter-games-2013",
    title: "Mario & Sonic at the Sochi 2014 Olympic Winter Games",
    year: 2013,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Wii U"],
    subseries: "Mario & Sonic series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-arcade-gp-dx-2013",
    title: "Mario Kart Arcade GP DX",
    year: 2013,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-fushigi-no-korokoro-catcher-2-2013",
    title: "Mario Party Fushigi no Korokoro Catcher 2",
    year: 2013,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-island-tour-2013",
    title: "Mario Party: Island Tour",
    year: 2013,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Nintendo 3DS"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-and-donkey-kong-minis-on-the-move-2013",
    title: "Mario and Donkey Kong: Minis on the Move",
    year: 2013,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo 3DS"],
    subseries: "Mario vs. Donkey Kong series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "nes-remix-2013",
    title: "NES Remix",
    year: 2013,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Wii U"],
    subseries: "NES Remix series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "new-super-luigi-u-2013",
    title: "New Super Luigi U",
    year: 2013,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Wii U"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-3d-world-2013",
    title: "Super Mario 3D World",
    year: 2013,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Wii U"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "captain-toad-treasure-tracker-2014",
    title: "Captain Toad: Treasure Tracker",
    year: 2014,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Wii U"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "club-nintendo-picross-2014",
    title: "Club Nintendo Picross+",
    year: 2014,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo 3DS"],
    subseries: "Picross series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-golf-world-tour-2014",
    title: "Mario Golf: World Tour",
    year: 2014,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo 3DS"],
    subseries: "Mario Golf series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-8-2014",
    title: "Mario Kart 8",
    year: 2014,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Wii U"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "nes-remix-2-2014",
    title: "NES Remix 2",
    year: 2014,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Wii U"],
    subseries: "NES Remix series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "nes-remix-pack-2014",
    title: "NES Remix Pack",
    year: 2014,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Wii U"],
    subseries: "NES Remix series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-smash-bros-for-nintendo-3ds-2014",
    title: "Super Smash Bros. for Nintendo 3DS",
    year: 2014,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Nintendo 3DS"],
    subseries: "Super Smash Bros. series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-smash-bros-for-wii-u-2014",
    title: "Super Smash Bros. for Wii U",
    year: 2014,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Wii U"],
    subseries: "Super Smash Bros. series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "ultimate-nes-remix-2014",
    title: "Ultimate NES Remix",
    year: 2014,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Nintendo 3DS"],
    subseries: "NES Remix series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "dr-mario-miracle-cure-2015",
    title: "Dr. Mario: Miracle Cure",
    year: 2015,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo 3DS"],
    subseries: "Dr. Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "luigi-s-mansion-arcade-2015",
    title: "Luigi's Mansion Arcade",
    year: 2015,
    franchise: "Mario",
    genre: "Adventure",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-luigi-paper-jam-2015",
    title: "Mario & Luigi: Paper Jam",
    year: 2015,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Nintendo 3DS"],
    subseries: "Mario & Luigi series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-10-2015",
    title: "Mario Party 10",
    year: 2015,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Wii U"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-tennis-ultra-smash-2015",
    title: "Mario Tennis: Ultra Smash",
    year: 2015,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Wii U"],
    subseries: "Mario Tennis series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-vs-donkey-kong-tipping-stars-2015",
    title: "Mario vs. Donkey Kong: Tipping Stars",
    year: 2015,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo 3DS", "Wii U"],
    subseries: "Mario vs. Donkey Kong series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "puzzle-dragons-super-mario-bros-edition-2015",
    title: "Puzzle & Dragons: Super Mario Bros. Edition",
    year: 2015,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Nintendo 3DS"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-maker-2015",
    title: "Super Mario Maker",
    year: 2015,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Wii U"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-sonic-at-the-rio-2016-olympic-games-2016",
    title: "Mario & Sonic at the Rio 2016 Olympic Games",
    year: 2016,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Wii U", "Nintendo 3DS"],
    subseries: "Mario & Sonic series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-sonic-at-the-rio-2016-olympic-games-arcade-edition-2016",
    title: "Mario & Sonic at the Rio 2016 Olympic Games Arcade Edition",
    year: 2016,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Arcade"],
    subseries: "Mario & Sonic series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-challenge-world-2016",
    title: "Mario Party Challenge World",
    year: 2016,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-star-rush-2016",
    title: "Mario Party: Star Rush",
    year: 2016,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Nintendo 3DS"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mini-mario-friends-amiibo-challenge-2016",
    title: "Mini Mario & Friends: amiibo Challenge",
    year: 2016,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo 3DS", "Wii U"],
    subseries: "Mario vs. Donkey Kong series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "paper-mario-color-splash-2016",
    title: "Paper Mario: Color Splash",
    year: 2016,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Wii U"],
    subseries: "Paper Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-maker-for-nintendo-3ds-2016",
    title: "Super Mario Maker for Nintendo 3DS",
    year: 2016,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo 3DS"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-run-2016",
    title: "Super Mario Run",
    year: 2016,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["iOS", "iPadOS", "Android"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-luigi-superstar-saga-bowser-s-minions-2017",
    title: "Mario & Luigi: Superstar Saga + Bowser's Minions",
    year: 2017,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Nintendo 3DS"],
    subseries: "Remakes",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-rabbids-kingdom-battle-2017",
    title: "Mario + Rabbids Kingdom Battle",
    year: 2017,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Nintendo Switch"],
    subseries: "Mario + Rabbids series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-8-deluxe-2017",
    title: "Mario Kart 8 Deluxe",
    year: 2017,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Nintendo Switch"],
    subseries: "Ports",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-arcade-gp-vr-2017",
    title: "Mario Kart Arcade GP VR",
    year: 2017,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Arcade"],
    subseries: "Arcade",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-the-top-100-2017",
    title: "Mario Party: The Top 100",
    year: 2017,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Nintendo 3DS"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-sports-superstars-2017",
    title: "Mario Sports Superstars",
    year: 2017,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo 3DS"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-odyssey-2017",
    title: "Super Mario Odyssey",
    year: 2017,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "captain-toad-treasure-tracker-2018",
    title: "Captain Toad: Treasure Tracker",
    year: 2018,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo Switch", "Nintendo 3DS"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "luigi-s-mansion-2018",
    title: "Luigi's Mansion",
    year: 2018,
    franchise: "Mario",
    genre: "Adventure",
    platforms: ["Nintendo 3DS"],
    subseries: "Remakes",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-luigi-bowser-s-inside-story-bowser-jr-s-journey-2018",
    title: "Mario & Luigi: Bowser's Inside Story + Bowser Jr.'s Journey",
    year: 2018,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Nintendo 3DS"],
    subseries: "Remakes",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-tennis-aces-2018",
    title: "Mario Tennis Aces",
    year: 2018,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo Switch"],
    subseries: "Mario Tennis series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-party-2018",
    title: "Super Mario Party",
    year: 2018,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Nintendo Switch"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-smash-bros-ultimate-2018",
    title: "Super Smash Bros. Ultimate",
    year: 2018,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Nintendo Switch"],
    subseries: "Super Smash Bros. series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "dr-mario-world-2019",
    title: "Dr. Mario World",
    year: 2019,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["iOS", "iPadOS", "Android"],
    subseries: "Dr. Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "luigi-s-mansion-3-2019",
    title: "Luigi's Mansion 3",
    year: 2019,
    franchise: "Mario",
    genre: "Adventure",
    platforms: ["Nintendo Switch"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-sonic-at-the-olympic-games-tokyo-2020-2019",
    title: "Mario & Sonic at the Olympic Games Tokyo 2020",
    year: 2019,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Nintendo Switch"],
    subseries: "Mario & Sonic series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-tour-2019",
    title: "Mario Kart Tour",
    year: 2019,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["iOS", "iPadOS", "Android"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "new-super-mario-bros-u-deluxe-2019",
    title: "New Super Mario Bros. U Deluxe",
    year: 2019,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-maker-2-2019",
    title: "Super Mario Maker 2",
    year: 2019,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "game-watch-super-mario-bros-2020",
    title: "Game & Watch: Super Mario Bros.",
    year: 2020,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Game & Watch"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-sonic-at-the-olympic-games-tokyo-2020-arcade-edition-2020",
    title: "Mario & Sonic at the Olympic Games Tokyo 2020 - Arcade Edition",
    year: 2020,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Arcade"],
    subseries: "Mario & Sonic series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-live-home-circuit-2020",
    title: "Mario Kart Live: Home Circuit",
    year: 2020,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Nintendo Switch"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "paper-mario-the-origami-king-2020",
    title: "Paper Mario: The Origami King",
    year: 2020,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Nintendo Switch"],
    subseries: "Paper Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-3d-all-stars-2020",
    title: "Super Mario 3D All-Stars",
    year: 2020,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-35-2020",
    title: "Super Mario Bros. 35",
    year: 2020,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-golf-super-rush-2021",
    title: "Mario Golf: Super Rush",
    year: 2021,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo Switch"],
    subseries: "Mario Golf series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-party-superstars-2021",
    title: "Mario Party Superstars",
    year: 2021,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Nintendo Switch"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-3d-world-bowser-s-fury-2021",
    title: "Super Mario 3D World + Bowser's Fury",
    year: 2021,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-rabbids-sparks-of-hope-2022",
    title: "Mario + Rabbids Sparks of Hope",
    year: 2022,
    franchise: "Mario",
    genre: "Crossover",
    platforms: ["Nintendo Switch"],
    subseries: "Mario + Rabbids series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-strikers-battle-league-2022",
    title: "Mario Strikers: Battle League",
    year: 2022,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo Switch"],
    subseries: "Mario Strikers series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-wonder-2023",
    title: "Super Mario Bros. Wonder",
    year: 2023,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"],
    subseries: "Super Mario series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-rpg-2023",
    title: "Super Mario RPG",
    year: 2023,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Nintendo Switch"],
    subseries: "Remakes",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "luigi-s-mansion-2-hd-2024",
    title: "Luigi's Mansion 2 HD",
    year: 2024,
    franchise: "Mario",
    genre: "Adventure",
    platforms: ["Nintendo Switch"],
    subseries: "Remakes",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-luigi-brothership-2024",
    title: "Mario & Luigi: Brothership",
    year: 2024,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Nintendo Switch"],
    subseries: "Mario & Luigi series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-vs-donkey-kong-2024",
    title: "Mario vs. Donkey Kong",
    year: 2024,
    franchise: "Mario",
    genre: "Puzzle",
    platforms: ["Nintendo Switch"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "paper-mario-the-thousand-year-door-2024",
    title: "Paper Mario: The Thousand-Year Door",
    year: 2024,
    franchise: "Mario",
    genre: "RPG",
    platforms: ["Nintendo Switch"],
    subseries: "Remakes",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "princess-peach-showtime-2024",
    title: "Princess Peach: Showtime!",
    year: 2024,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"],
    subseries: "Other",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-party-jamboree-2024",
    title: "Super Mario Party Jamboree",
    year: 2024,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Nintendo Switch"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "hello-mario-2025",
    title: "Hello, Mario!",
    year: 2025,
    franchise: "Mario",
    genre: "Arcade",
    platforms: ["iOS", "iPadOS", "Android", "Nintendo Switch"],
    subseries: "Other games",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-kart-world-2025",
    title: "Mario Kart World",
    year: 2025,
    franchise: "Mario",
    genre: "Racing",
    platforms: ["Nintendo Switch 2"],
    subseries: "Main",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-galaxy-2025",
    title: "Super Mario Galaxy",
    year: 2025,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-galaxy-super-mario-galaxy-2-2025",
    title: "Super Mario Galaxy + Super Mario Galaxy 2",
    year: 2025,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-galaxy-2-2025",
    title: "Super Mario Galaxy 2",
    year: 2025,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-party-jamboree-nintendo-switch-2-edition-jamboree-tv-2025",
    title: "Super Mario Party Jamboree – Nintendo Switch 2 Edition + Jamboree TV",
    year: 2025,
    franchise: "Mario",
    genre: "Party",
    platforms: ["Nintendo Switch 2"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "mario-tennis-fever-2026",
    title: "Mario Tennis Fever",
    year: 2026,
    franchise: "Mario",
    genre: "Sports",
    platforms: ["Nintendo Switch 2"],
    subseries: "Mario Tennis series",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "super-mario-bros-wonder-nintendo-switch-2-edition-meetup-in-bellabel-park-2026",
    title: "Super Mario Bros. Wonder – Nintendo Switch 2 Edition + Meetup in Bellabel Park",
    year: 2026,
    franchise: "Mario",
    genre: "Platformer",
    platforms: ["Nintendo Switch 2"],
    subseries: "Reissues",
    source: "https://www.mariowiki.com/Games_by_System"
  },
  {
    id: "contra-1987",
    title: "Contra",
    year: 1987,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Arcade", "Nintendo Entertainment System", "MSX2", "MS-DOS", "Commodore 64", "Amstrad CPC", "ZX Spectrum"],
    aliases: ["Gryzor", "Probotector"],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "super-contra-1988",
    title: "Super Contra",
    year: 1988,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Arcade", "Nintendo Entertainment System", "MS-DOS", "Amiga"],
    aliases: ["Super C", "Probotector II: Return of the Evil Forces"],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "operation-c-1991",
    title: "Operation C",
    year: 1991,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Game Boy"],
    aliases: ["Contra (Game Boy)"],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-iii-the-alien-wars-1992",
    title: "Contra III: The Alien Wars",
    year: 1992,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Super Nintendo"],
    aliases: ["Super Probotector: Alien Rebels", "Contra Spirits"],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-force-1992",
    title: "Contra Force",
    year: 1992,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Nintendo Entertainment System"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-hard-corps-1994",
    title: "Contra: Hard Corps",
    year: 1994,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Sega Genesis / Mega Drive"],
    aliases: ["Probotector (Mega Drive)"],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-the-alien-wars-1994",
    title: "Contra: The Alien Wars",
    year: 1994,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Game Boy"],
    aliases: ["Probotector 2 (Game Boy)"],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-legacy-of-war-1996",
    title: "Contra: Legacy of War",
    year: 1996,
    franchise: "Contra",
    genre: "Action",
    platforms: ["PlayStation", "Sega Saturn"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "c-the-contra-adventure-1998",
    title: "C: The Contra Adventure",
    year: 1998,
    franchise: "Contra",
    genre: "Action",
    platforms: ["PlayStation"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-shattered-soldier-2002",
    title: "Contra: Shattered Soldier",
    year: 2002,
    franchise: "Contra",
    genre: "Action",
    platforms: ["PlayStation 2"],
    aliases: ["Shin Contra"],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-advance-the-alien-wars-ex-2002",
    title: "Contra Advance: The Alien Wars EX",
    year: 2002,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Game Boy Advance"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "neo-contra-2004",
    title: "Neo Contra",
    year: 2004,
    franchise: "Contra",
    genre: "Action",
    platforms: ["PlayStation 2"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-4-2007",
    title: "Contra 4",
    year: 2007,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Nintendo DS"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-the-war-of-the-worlds-2009",
    title: "Contra: The War of the Worlds",
    year: 2009,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Java ME"],
    aliases: ["Contra: Planet Force"],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-rebirth-2009",
    title: "Contra ReBirth",
    year: 2009,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Wii"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-evolution-2010",
    title: "Contra: Evolution",
    year: 2010,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Arcade", "Android", "iOS"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "hard-corps-uprising-2011",
    title: "Hard Corps: Uprising",
    year: 2011,
    franchise: "Contra",
    genre: "Action",
    platforms: ["PlayStation 3", "Xbox 360"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-3d-2013",
    title: "Contra 3D",
    year: 2013,
    franchise: "Contra",
    genre: "Arcade",
    platforms: ["Pachislot"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "neo-contra-slot-machine-2014",
    title: "Neo Contra (slot machine)",
    year: 2014,
    franchise: "Contra",
    genre: "Arcade",
    platforms: ["Slot machine"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "neo-contra-warrior-reloaded-2016",
    title: "Neo Contra: Warrior Reloaded",
    year: 2016,
    franchise: "Contra",
    genre: "Arcade",
    platforms: ["Slot machine"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "neo-contra-samurai-strike-2016",
    title: "Neo Contra: Samurai Strike",
    year: 2016,
    franchise: "Contra",
    genre: "Arcade",
    platforms: ["Slot machine"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-returns-2017",
    title: "Contra Returns",
    year: 2017,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Android", "iOS"],
    aliases: ["Contra: Return"],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-anniversary-collection-2019",
    title: "Contra Anniversary Collection",
    year: 2019,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Windows", "PlayStation 4", "Xbox One", "Nintendo Switch"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-rogue-corps-2019",
    title: "Contra: Rogue Corps",
    year: 2019,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Windows", "PlayStation 4", "Xbox One", "Nintendo Switch"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-operation-galuga-2024",
    title: "Contra: Operation Galuga",
    year: 2024,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Windows", "PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X|S", "Nintendo Switch"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "contra-burst-2025",
    title: "Contra Burst",
    year: 2025,
    franchise: "Contra",
    genre: "Action",
    platforms: ["Arcade"],
    aliases: [],
    source: "https://en.wikipedia.org/wiki/Contra_(series)"
  },
  {
    id: "grand-theft-auto-1997",
    title: "Grand Theft Auto",
    year: 1997,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Windows", "MS-DOS", "PlayStation", "Game Boy Color"],
    subseries: "Mainline",
    aliases: ["GTA"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-london-1969-1999",
    title: "Grand Theft Auto: London 1969",
    year: 1999,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Windows", "MS-DOS", "PlayStation"],
    subseries: "Expansion",
    aliases: ["GTA: London 1969"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-london-1961-1999",
    title: "Grand Theft Auto: London 1961",
    year: 1999,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Windows", "MS-DOS"],
    subseries: "Expansion",
    aliases: ["GTA: London 1961"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-2-1999",
    title: "Grand Theft Auto 2",
    year: 1999,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Windows", "PlayStation", "Dreamcast", "Game Boy Color"],
    subseries: "Mainline",
    aliases: ["GTA 2"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-director-s-cut-1999",
    title: "Grand Theft Auto: Director's Cut",
    year: 1999,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Windows", "MS-DOS", "PlayStation"],
    subseries: "Compilation",
    aliases: ["GTA: Director's Cut"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-iii-2001",
    title: "Grand Theft Auto III",
    year: 2001,
    franchise: "GTA",
    genre: "Action",
    platforms: ["PlayStation 2", "Xbox", "Windows", "macOS", "Android", "iOS", "Fire OS"],
    subseries: "Mainline",
    aliases: ["GTA III"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-vice-city-2002",
    title: "Grand Theft Auto: Vice City",
    year: 2002,
    franchise: "GTA",
    genre: "Action",
    platforms: ["PlayStation 2", "Xbox", "Windows", "macOS", "Android", "iOS", "Fire OS"],
    subseries: "Mainline",
    aliases: ["GTA: Vice City"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-the-classics-collection-2003",
    title: "Grand Theft Auto: The Classics Collection",
    year: 2003,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Windows", "PlayStation"],
    subseries: "Compilation",
    aliases: ["GTA: The Classics Collection"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-double-pack-2003",
    title: "Grand Theft Auto: Double Pack",
    year: 2003,
    franchise: "GTA",
    genre: "Action",
    platforms: ["PlayStation 2", "Xbox"],
    subseries: "Compilation",
    aliases: ["GTA: Double Pack"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-san-andreas-2004",
    title: "Grand Theft Auto: San Andreas",
    year: 2004,
    franchise: "GTA",
    genre: "Action",
    platforms: ["PlayStation 2", "Xbox", "Windows", "macOS", "PlayStation 3", "Xbox 360", "Android", "iOS", "Windows Phone", "Fire OS"],
    subseries: "Mainline",
    aliases: ["GTA: San Andreas"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-advance-2004",
    title: "Grand Theft Auto Advance",
    year: 2004,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Game Boy Advance"],
    subseries: "Handheld",
    aliases: ["GTA Advance"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-liberty-city-stories-2005",
    title: "Grand Theft Auto: Liberty City Stories",
    year: 2005,
    franchise: "GTA",
    genre: "Action",
    platforms: ["PlayStation Portable", "PlayStation 2", "Android", "iOS", "Fire OS"],
    subseries: "Handheld",
    aliases: ["GTA: Liberty City Stories"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-the-trilogy-2005",
    title: "Grand Theft Auto: The Trilogy",
    year: 2005,
    franchise: "GTA",
    genre: "Action",
    platforms: ["PlayStation 2", "Xbox", "Windows", "macOS"],
    subseries: "Compilation",
    aliases: ["GTA: The Trilogy"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-vice-city-stories-2006",
    title: "Grand Theft Auto: Vice City Stories",
    year: 2006,
    franchise: "GTA",
    genre: "Action",
    platforms: ["PlayStation Portable", "PlayStation 2"],
    subseries: "Handheld",
    aliases: ["GTA: Vice City Stories"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-iv-2008",
    title: "Grand Theft Auto IV",
    year: 2008,
    franchise: "GTA",
    genre: "Action",
    platforms: ["PlayStation 3", "Xbox 360", "Windows"],
    subseries: "Mainline",
    aliases: ["GTA IV"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-iv-the-lost-and-damned-2009",
    title: "Grand Theft Auto IV: The Lost and Damned",
    year: 2009,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Xbox 360", "PlayStation 3", "Windows"],
    subseries: "Expansion",
    aliases: ["GTA IV: The Lost and Damned"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-the-ballad-of-gay-tony-2009",
    title: "Grand Theft Auto: The Ballad of Gay Tony",
    year: 2009,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Xbox 360", "PlayStation 3", "Windows"],
    subseries: "Expansion",
    aliases: ["GTA: The Ballad of Gay Tony"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-chinatown-wars-2009",
    title: "Grand Theft Auto: Chinatown Wars",
    year: 2009,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Nintendo DS", "PlayStation Portable", "Android", "iOS", "Fire OS"],
    subseries: "Handheld",
    aliases: ["GTA: Chinatown Wars"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-episodes-from-liberty-city-2009",
    title: "Grand Theft Auto: Episodes from Liberty City",
    year: 2009,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Xbox 360", "PlayStation 3", "Windows"],
    subseries: "Compilation",
    aliases: ["GTA: Episodes from Liberty City"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-liberty-city-stories-vice-city-stories-double-pack-2009",
    title: "Grand Theft Auto: Liberty City Stories & Vice City Stories Double Pack",
    year: 2009,
    franchise: "GTA",
    genre: "Action",
    platforms: ["PlayStation 2", "PlayStation Portable"],
    subseries: "Compilation",
    aliases: ["GTA: Liberty City Stories & Vice City Stories Double Pack"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-iv-complete-edition-2010",
    title: "Grand Theft Auto IV: Complete Edition",
    year: 2010,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Windows", "PlayStation 3", "Xbox 360"],
    subseries: "Compilation",
    aliases: ["GTA IV: Complete Edition"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-v-2013",
    title: "Grand Theft Auto V",
    year: 2013,
    franchise: "GTA",
    genre: "Action",
    platforms: ["PlayStation 3", "Xbox 360", "PlayStation 4", "Xbox One", "Windows", "PlayStation 5", "Xbox Series X|S"],
    subseries: "Mainline",
    aliases: ["GTA V"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto",
    spoilerfreestory: "Michael De Santa is a wealthy, retired bank robber living a miserable life in Los Santos under a secret deal with the FIB. He meets Franklin Clinton, a young street hustler looking to make real money, and takes him under his wing. This game story revolves around how his story progress and his past confronts him",
    spoilerstory: "In 2004, bank robbers Michael Townley, Trevor Philips, and their accomplice Brad Snider rob a bank in Ludendorff, North Yankton. The job goes wrong, and corrupt FIB agent Dave Norton ambushes them. Dave shoots Brad, killing him, and stages Michael's death so Michael can secretly enter witness protection in Los Santos under the new last name De Santa. Trevor escapes into the wilderness, believing Michael is dead and Brad is in prison.\nNine years later in 2013, Michael lives in a Los Santos mansion, but his wife Amanda cheats on him, his kids hate him, and he is deeply unhappy. Meanwhile, Franklin Clinton works as a repo man for a crooked car dealer. When Franklin is sent to repossess a car from Michael's son, Jimmy, Michael hides in the backseat and holds Franklin at gunpoint, sparking an unlikely mentor-student friendship.\nMichael soon catches his wife with her tennis coach and chases him to a hillside stilt house, pulling the deck down with a pickup truck. The house belongs to Mexican cartel boss Martin Madrazo, who demands 2.5 million dollars in repairs. Michael contacts his old hacker friend, Lester Crest, and recruits Franklin to rob Vangelico, a high-end jewelry store. During the robbery, Michael drops his signature movie quote on camera. Out in the desert town of Sandy Shores, Trevor hears Michael's exact quote on a TV news report about the robbery. Realizing Michael is alive, Trevor abandons his meth and gunrunning feud with the Lost MC biker gang and drives to Los Santos to confront his old friend.\nDave Norton and his corrupt superior, Steve Haines, realize Michael is back in action. To cover up their own illegal deal from 2004, they blackmail Michael, Trevor, and Franklin into carrying out dangerous raids against their rival agency, the IAA, and a private military contractor named Merryweather. Through Steve Haines, the trio also meets Devin Weston, an arrogant billionaire venture capitalist who hires them to steal rare supercars, though he later refuses to pay them.\nWhen Martin Madrazo refuses to pay Trevor for a separate job, Trevor kidnaps Madrazo's wife, Patricia, and genuinely falls in love with her. Because Madrazo's cartel puts a hit on Michael and Trevor, the two are forced to hide out in Trevor's trailer in Sandy Shores. During this chaotic period, Michael also fulfills a lifelong dream by working as a movie producer at Richards Majestic studios, though Devin Weston repeatedly tries to ruin his film projects.\nAfter returning Patricia to Madrazo to make peace, Trevor grows suspicious about Brad's fate. He flies back to North Yankton, digs up Michael's fake grave, and finds Brad's body inside. Furious at Michael's nine-year lie, Trevor abandons Michael in the snow, leaving him to be captured by Chinese Triad gangsters who hold a grudge against Trevor. Franklin tracks Michael down to a slaughterhouse and rescues him, though the rift between Michael and Trevor remains deep.\nWith tensions still high between Michael and Trevor, the trio agrees to one final, massive job before parting ways. They decide to rob the Union Depository, the central gold reserve of Los Santos. Using Lester's elaborate plan, they infiltrate the vault, drill through the walls, and escape with 200 million dollars in gold bars after surviving a massive shootout with Merryweather mercenaries.\nImmediately after the heist, Steve Haines orders Franklin to kill Trevor, whom the FIB considers too unstable. At the same time, Devin Weston visits Franklin and demands that he kill Michael as revenge for ruining one of Devin's movie deals. Franklin is left with three possible choices that determine how the story ends.\nIf Franklin chooses to kill Trevor, he teams up with Michael to chase Trevor to an oil field, where they shoot a fuel tank and burn him alive, leading Michael and Franklin to cut ties afterward. If Franklin chooses to kill Michael, he lures Michael to a power plant, chases him up a tall tower, and lets him fall to his death, causing a disgusted Trevor to cut ties with Franklin.\nIn the canonical ending, known as Deathwish, Franklin calls Lester for help and teams up with both Michael and Trevor. They lure the FIB and Merryweather into an ambush at a foundry and wipe out their attackers. The trio then splits up to assassinate their remaining enemies, with Trevor killing Steve Haines, Michael killing Franklin's old gang rival Stretch, and Franklin killing Triad leader Wei Cheng. Finally, Trevor kidnaps Devin Weston, locks him in the trunk of his own car, and the three friends push the car off a cliff into the ocean, cementing their loyalty to one another."
  },
  {
    id: "grand-theft-auto-online-2013",
    title: "Grand Theft Auto Online",
    year: 2013,
    franchise: "GTA",
    genre: "Action",
    platforms: ["PlayStation 3", "Xbox 360", "PlayStation 4", "Xbox One", "Windows", "PlayStation 5", "Xbox Series X|S"],
    subseries: "Online",
    aliases: ["GTA Online"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-the-trilogy-the-definitive-edition-2021",
    title: "Grand Theft Auto: The Trilogy - The Definitive Edition",
    year: 2021,
    franchise: "GTA",
    genre: "Action",
    platforms: ["Windows", "PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X|S", "Nintendo Switch", "Android", "iOS"],
    subseries: "Remaster",
    aliases: ["GTA: The Trilogy - The Definitive Edition"],
    source: "https://en.wikipedia.org/wiki/Grand_Theft_Auto"
  },
  {
    id: "grand-theft-auto-vi-2026",
    title: "Grand Theft Auto VI",
    year: 2026,
    franchise: "GTA",
    genre: "Action",
    platforms: ["PlayStation 5", "Xbox Series X|S"],
    subseries: "Mainline",
    aliases: ["GTA VI"],
    source: "https://www.rockstargames.com/VI",
    status: "Upcoming",
    release: "2026-11-19"
  },
  {
    id: "marvels-spider-man-2018",
    title: "Marvel's Spider-Man",
    year: 2018,
    franchise: "Marvel",
    genre: "Action",
    platforms: ["PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X|S"],
    subseries: "Mainline",
    aliases: ["Spider-Man"],
    source: "https://www.marvel.com/games/spider-man",
    status: "Released",
    release: "2018-09-07"
  },
  {
    id: "marvels-avengers-2020",
    title: "Marvel's Avengers",
    year: 2020,
    franchise: "Marvel",
    genre: "Action",
    platforms: ["PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X|S"],
    subseries: "Mainline",
    aliases: ["Spider-Man"],
    source: "https://www.marvel.com/games/spider-man",
    status: "Released",
    release: "2020-11-12"
  },
  {
    id: "marvels-spider-man-miles-morales-2020",
    title: "Marvel's Spider-Man: Miles Morales",
    year: 2020,
    franchise: "Marvel",
    genre: "Action",
    platforms: ["PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X|S"],
    subseries: "Mainline",
    aliases: ["Spider-Man"],
    source: "https://www.marvel.com/games/spider-man",
    status: "Released",
    release: "2020-11-12"
  },
  {
    id: "marvels-guardians-of-the-galaxy-2021",
    title: "Marvel's Guardian's of the Galaxy",
    year: 2021,
    franchise: "Marvel",
    genre: "Action",
    platforms: ["PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X|S"],
    subseries: "Mainline",
    aliases: ["Spider-Man"],
    source: "https://www.marvel.com/games/spider-man",
    status: "Upcoming",
    release: "2023-10-20"
  },
  {
    id: "marvels-spider-man-2-2023",
    title: "Marvel's Spider-Man 2",
    year: 2023,
    franchise: "Marvel",
    genre: "Action",
    platforms: ["PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X|S"],
    subseries: "Mainline",
    aliases: ["Spider-Man"],
    source: "https://www.marvel.com/games/spider-man",
    status: "Upcoming",
    release: "2023-10-20"
  },
  {
    id: "marvels-wolverine-2026",
    title: "Marvel's Wolverine",
    year: 2026,
    franchise: "Marvel",
    genre: "Action",
    platforms: ["PlayStation 4", "PlayStation 5", "Xbox One", "Xbox Series X|S"],
    subseries: "Mainline",
    aliases: ["Spider-Man"],
    source: "https://www.marvel.com/games/spider-man",
    status: "Upcoming",
    release: "2023-10-20"
  }
];

module.exports = mList;