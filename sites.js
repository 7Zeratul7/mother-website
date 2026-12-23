// The sites on the page, in the order they are shown.
//
// repo   name of the GitHub repository (the link is built from it)
// name   the title on the tile
// group  learn, body, home or play
// bg/fg  tile colour and text colour, taken from the site itself
// shot   picture in the shots folder
// nl/en  one line about the site
//
// A new site with GitHub Pages switched on appears on the page by itself, as a
// plain tile at the end. Add it here to give it a picture, colours and a text.

window.GITHUB_USER = "7Zeratul7";

// Repositories that should never get a tile.
window.HIDDEN = ["mother-website"];

window.SITES = [
  { repo: "tradetrainer", name: "Trade Trainer", group: "learn", bg: "#0e1116", fg: "#f2a93b", shot: "tradetrainer.webp",
    nl: "Leer traden van cadet tot master, met nieuwstijden en een ordercalculator.",
    en: "Learn to trade from cadet to master, with news times and an order calculator." },
  { repo: "Receptenboek-Mark", name: "Receptenboek", group: "home", bg: "#fffdf8", fg: "#2a4c9a", shot: "Receptenboek-Mark.webp",
    nl: "Ruim 300 gerechten en cocktails, met zoeken, voorraad en boodschappenlijst.",
    en: "Over 300 dishes and cocktails, with search, pantry and shopping list." },
  { repo: "spanish-trainer", name: "Español Latino", group: "learn", bg: "#e2603a", fg: "#1d0d06", shot: "spanish-trainer.webp",
    nl: "Latijns-Amerikaans Spaans, stap voor stap van A1 tot C2.",
    en: "Latin American Spanish, step by step from A1 to C2. For Dutch speakers." },
  { repo: "pokertrainer", name: "Poker Trainer", group: "learn", bg: "#3a2416", fg: "#f2c66b", shot: "pokertrainer.webp",
    nl: "Oefen poker tegen tegenstanders met zwakke plekken en een coach die meekijkt.",
    en: "Practise poker against opponents with weak spots, and a coach watching every move." },
  { repo: "yoga-platform", name: "Unstuck", group: "body", bg: "#0e5c54", fg: "#d5e9e4", shot: "yoga-platform.webp",
    nl: "Dagelijks rekken en ademen voor een lijf dat vastzit van stress en zitten.",
    en: "Daily stretching and breathing for a body stuck from stress and sitting." },
  { repo: "film-serie-wijzer", name: "Film- en Seriewijzer", group: "play", bg: "#b3134f", fg: "#ffffff", shot: "film-serie-wijzer.webp",
    nl: "Vertel wat je gezien hebt en krijg tips voor wat je hierna kijkt.",
    en: "Say what you have seen and get tips for what to watch next." },
  { repo: "guitar-trainer", name: "Fretforge", group: "learn", bg: "#17131c", fg: "#ff8a4f", shot: "guitar-trainer.webp",
    nl: "Leer gitaar met rock en metal. De app luistert mee en scoort elke noot.",
    en: "Learn guitar with rock and metal. It listens and scores every note." },
  { repo: "schoonmaak-hub", name: "Studio Schoon", group: "home", bg: "#f5c431", fg: "#241a00", shot: "schoonmaak-hub.webp",
    nl: "Schoonmaken in kleine stappen, met het juiste middel erbij.",
    en: "Cleaning in small steps, with the right product for each job." },
  { repo: "Linehaul-Tycoon", name: "Linehaul Tycoon", group: "play", bg: "#18202a", fg: "#ffd27a", shot: "Linehaul-Tycoon.webp",
    nl: "Bouw vanuit Duiven een transportnetwerk van vrachtwagens en steden.",
    en: "Build a freight network of trucks and cities, starting from Duiven." },
  { repo: "benzine-verbruik", name: "Tankboek", group: "home", bg: "#cfe3df", fg: "#0a4a44", shot: "benzine-verbruik.webp",
    nl: "Houd tankbeurten, verbruik en kosten per kilometer bij.",
    en: "Track fill-ups, fuel use and cost per kilometre." },
  { repo: "trainingslog", name: "Trainingslog", group: "body", bg: "#0f0f0f", fg: "#ff7a1f", shot: "trainingslog.webp",
    nl: "Schema, sets en gewichten van elke krachttraining.",
    en: "Plan, sets and weights for every strength workout." },
  { repo: "Apotheek-Mark", name: "Apotheek", group: "body", bg: "#d4eadf", fg: "#07513e", shot: "Apotheek-Mark.svg",
    nl: "De huisapotheek op één plek: wat er in huis is en waarvoor.",
    en: "The home medicine cabinet in one place: what is there and what it is for." }
];
