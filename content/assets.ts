import type { CinematicAsset } from "./types";

/**
 * Static asset manifest. This is the only place image paths live; swap this
 * module (or the repository that reads it) for an API when the upload
 * pipeline exists.
 */
export const assets: readonly CinematicAsset[] = [
  {
    "id": "leonida-skyline-1",
    "src": "/images/Places/Vice City/Vice_City_27.jpg",
    "chapter": "leonida",
    "slot": "skyline",
    "order": 1,
    "category": "environment",
    "alt": "Vice City skyline glowing under a violet dusk",
    "focalPoint": {
      "x": 50,
      "y": 40
    },
    "variants": {
      "light": {
        "src": "/images/Places/Vice City/Vice_City_15.jpg",
        "alt": "Sunlit Vice City marina with the downtown skyline behind it"
      }
    }
  },
  {
    "id": "leonida-subject-1",
    "src": "/images/People/Jason and Lucia/Jason_and_Lucia_01.jpg",
    "chapter": "leonida",
    "slot": "subject",
    "order": 1,
    "category": "character",
    "alt": "Jason and Lucia standing close at the Vice City waterfront",
    "focalPoint": {
      "x": 34,
      "y": 30
    },
    "character": "both",
    "cutout": "/images/cutouts/jason-lucia-harbor-cutout.webp"
  },
  {
    "id": "city-gateway-1",
    "src": "/images/Places/Vice City/Vice_City_01.jpg",
    "chapter": "city",
    "slot": "gateway",
    "order": 1,
    "category": "environment",
    "alt": "Giant illuminated Vice City letters with a jet passing overhead",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "title": "Vice City",
    "label": "Now arriving"
  },
  {
    "id": "city-filmstrip-1",
    "src": "/images/Places/Vice City/Vice_City_10.jpg",
    "chapter": "city",
    "slot": "filmstrip",
    "order": 1,
    "category": "environment",
    "alt": "Twin curved towers over turquoise water",
    "focalPoint": {
      "x": 35,
      "y": 50
    },
    "title": "Brickell Waters",
    "label": "07:40",
    "description": "Glass towers catch the first light while speedboats cut the bay."
  },
  {
    "id": "city-filmstrip-2",
    "src": "/images/Places/Vice City/Vice_City_05.jpg",
    "chapter": "city",
    "slot": "filmstrip",
    "order": 2,
    "category": "environment",
    "alt": "Crowded beach beside a yellow lifeguard tower",
    "focalPoint": {
      "x": 45,
      "y": 55
    },
    "title": "Ocean Beach",
    "label": "12:15",
    "description": "Sunburn, spilled drinks and nobody in a hurry."
  },
  {
    "id": "city-filmstrip-3",
    "src": "/images/Places/Vice City/Vice_City_09.jpg",
    "chapter": "city",
    "slot": "filmstrip",
    "order": 3,
    "category": "environment",
    "alt": "Painted highway pillars above a street with lowriders",
    "focalPoint": {
      "x": 60,
      "y": 50
    },
    "title": "Under the Overpass",
    "label": "16:05",
    "description": "Every pillar is a mural. Every corner has an audience."
  },
  {
    "id": "city-filmstrip-4",
    "src": "/images/Places/Vice City/Vice_City_11.jpg",
    "chapter": "city",
    "slot": "filmstrip",
    "order": 4,
    "category": "environment",
    "alt": "Tower block against an orange sunset sky",
    "focalPoint": {
      "x": 35,
      "y": 45
    },
    "title": "Golden Hour",
    "label": "18:50",
    "description": "The whole city pretends to be a postcard for nine minutes."
  },
  {
    "id": "city-filmstrip-5",
    "src": "/images/Places/Vice City/Vice_City_06.jpg",
    "chapter": "city",
    "slot": "filmstrip",
    "order": 5,
    "category": "environment",
    "alt": "Neon-lit hotel strip with police and revellers",
    "focalPoint": {
      "x": 45,
      "y": 55
    },
    "title": "Ocean Drive",
    "label": "22:30",
    "description": "Pink light, blue light. It gets hard to tell which is which."
  },
  {
    "id": "city-filmstrip-6",
    "src": "/images/Places/Vice City/Vice_City_13.jpg",
    "chapter": "city",
    "slot": "filmstrip",
    "order": 6,
    "category": "environment",
    "alt": "Packed nightclub washed in teal light",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "title": "The Floor",
    "label": "01:45",
    "description": "Bass you can feel in your teeth."
  },
  {
    "id": "city-filmstrip-7",
    "src": "/images/Places/Vice City/Vice_City_22.jpg",
    "chapter": "city",
    "slot": "filmstrip",
    "order": 7,
    "category": "environment",
    "alt": "Neon gas station under a purple pre-dawn sky",
    "focalPoint": {
      "x": 60,
      "y": 45
    },
    "title": "Last Stop",
    "label": "04:20",
    "description": "The city never sleeps. It just changes shifts."
  },
  {
    "id": "jason-beat-1",
    "src": "/images/People/Jason Duval/Jason_Duval_02.jpg",
    "chapter": "jason",
    "slot": "beat",
    "order": 1,
    "category": "character",
    "alt": "Jason leaning back in a pickup, wearing a Leonida tank top",
    "focalPoint": {
      "x": 36,
      "y": 30
    },
    "character": "jason",
    "cutout": "/images/cutouts/jason-truck-cutout.webp",
    "label": "The Keys",
    "title": "Easy does it. Until it doesn't.",
    "description": "Grew up around grifters and crooks. Tried the Army to outrun it, and landed in the Keys running errands for the local smugglers."
  },
  {
    "id": "jason-beat-2",
    "src": "/images/People/Jason Duval/Jason_Duval_01.jpg",
    "chapter": "jason",
    "slot": "beat",
    "order": 2,
    "category": "vehicle",
    "alt": "Jason beside a green superbike under palm trees",
    "focalPoint": {
      "x": 70,
      "y": 25
    },
    "character": "jason",
    "cutout": "/images/cutouts/jason-motorbike-cutout.webp",
    "label": "The work",
    "title": "Another day, another favour.",
    "description": "He wants an easy life. What he keeps getting is harder: collections, pickups and people who don't take no."
  },
  {
    "id": "jason-beat-3",
    "src": "/images/People/Jason Duval/Jason_Duval_10.jpg",
    "chapter": "jason",
    "slot": "beat",
    "order": 3,
    "category": "action",
    "alt": "Jason in a hood and cap, holding a rifle in teal shadow",
    "focalPoint": {
      "x": 62,
      "y": 30
    },
    "character": "jason",
    "cutout": "/images/cutouts/jason-hood-cutout.webp",
    "label": "The turn",
    "title": "Then he met someone worth the risk.",
    "description": "Meeting Lucia could be the best or the worst thing that ever happens to him. He is still deciding which."
  },
  {
    "id": "lucia-cover-1",
    "src": "/images/People/Lucia Caminos/Lucia_Caminos_11.jpg",
    "chapter": "lucia",
    "slot": "cover",
    "order": 1,
    "category": "character",
    "alt": "Lucia in violet neon behind rain-streaked glass, holding a pistol",
    "focalPoint": {
      "x": 76,
      "y": 35
    },
    "character": "lucia",
    "cutout": "/images/cutouts/lucia-neon-rain-cutout.webp"
  },
  {
    "id": "lucia-story-1",
    "src": "/images/People/Lucia Caminos/Lucia_Caminos_01.jpg",
    "chapter": "lucia",
    "slot": "story",
    "order": 1,
    "category": "character",
    "alt": "Lucia throwing a punch in a boxing gym",
    "focalPoint": {
      "x": 48,
      "y": 35
    },
    "title": "Raised to fight",
    "label": "Chapter one",
    "description": "Her father had her sparring almost as soon as she could walk.",
    "character": "lucia"
  },
  {
    "id": "lucia-story-2",
    "src": "/images/People/Lucia Caminos/Lucia_Caminos_05.jpg",
    "chapter": "lucia",
    "slot": "story",
    "order": 2,
    "category": "character",
    "alt": "Lucia in an orange prison uniform and handcuffs",
    "focalPoint": {
      "x": 60,
      "y": 40
    },
    "title": "Time served",
    "label": "Leonida Penitentiary",
    "description": "Life came swinging. Fighting for her family put her inside.",
    "character": "lucia"
  },
  {
    "id": "lucia-story-3",
    "src": "/images/People/Lucia Caminos/Lucia_Caminos_03.jpg",
    "chapter": "lucia",
    "slot": "story",
    "order": 3,
    "category": "character",
    "alt": "Lucia sitting on a motorbike beneath a liquor bar sign",
    "focalPoint": {
      "x": 45,
      "y": 35
    },
    "title": "Out, and focused",
    "label": "Release day",
    "description": "Luck got her out. She does not plan on needing it again.",
    "character": "lucia"
  },
  {
    "id": "lucia-closing-1",
    "src": "/images/People/Lucia Caminos/Lucia_Caminos_14.jpg",
    "chapter": "lucia",
    "slot": "closing",
    "order": 1,
    "category": "character",
    "alt": "Lucia in profile light with police lights behind her",
    "focalPoint": {
      "x": 33,
      "y": 35
    },
    "character": "lucia",
    "title": "Only smart moves from here.",
    "description": "She wants the life her mother dreamed about back in Liberty City — and she is done waiting for it to be offered.",
    "cutout": "/images/cutouts/lucia-night-lights-cutout.webp"
  },
  {
    "id": "duo-half-jason-1",
    "src": "/images/People/Jason Duval/Jason_Duval_18.jpg",
    "chapter": "duo",
    "slot": "half-jason",
    "order": 1,
    "category": "character",
    "alt": "Jason at a night-time gas station",
    "focalPoint": {
      "x": 63,
      "y": 35
    },
    "character": "jason"
  },
  {
    "id": "duo-half-lucia-1",
    "src": "/images/People/Lucia Caminos/Lucia_Caminos_10.jpg",
    "chapter": "duo",
    "slot": "half-lucia",
    "order": 1,
    "category": "character",
    "alt": "Lucia looking out from a car window in pink light",
    "focalPoint": {
      "x": 42,
      "y": 35
    },
    "character": "lucia"
  },
  {
    "id": "duo-reveal-1",
    "src": "/images/People/Jason and Lucia/Jason_and_Lucia_13.jpg",
    "chapter": "duo",
    "slot": "reveal",
    "order": 1,
    "category": "character",
    "alt": "Jason and Lucia embracing at sunset as helicopters circle",
    "focalPoint": {
      "x": 33,
      "y": 45
    },
    "character": "both",
    "title": "Together",
    "label": "No. 1",
    "description": "An easy score goes wrong, and the only person either of them can count on is the other."
  },
  {
    "id": "duo-reveal-2",
    "src": "/images/People/Jason and Lucia/Jason_and_Lucia_15.jpg",
    "chapter": "duo",
    "slot": "reveal",
    "order": 2,
    "category": "action",
    "alt": "Jason and Lucia holding up a store with their faces covered",
    "focalPoint": {
      "x": 50,
      "y": 45
    },
    "title": "In it",
    "description": "Matching masks. Matching alibis.",
    "character": "both",
    "label": "No. 2"
  },
  {
    "id": "duo-reveal-3",
    "src": "/images/People/Jason and Lucia/Jason_and_Lucia_12.jpg",
    "chapter": "duo",
    "slot": "reveal",
    "order": 3,
    "category": "action",
    "alt": "Jason and Lucia moving through a dark corridor, armed",
    "focalPoint": {
      "x": 65,
      "y": 45
    },
    "title": "Watching each other's back",
    "description": "Trust is the only thing they didn't have to steal.",
    "character": "both",
    "label": "No. 3"
  },
  {
    "id": "duo-reveal-4",
    "src": "/images/People/Jason and Lucia/Jason_and_Lucia_08.jpg",
    "chapter": "duo",
    "slot": "reveal",
    "order": 4,
    "category": "action",
    "alt": "Jason and Lucia walking toward a fire carrying bags",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "title": "No way back",
    "description": "Whatever is burning, they are walking into it side by side.",
    "character": "both",
    "label": "No. 4"
  },
  {
    "id": "underworld-evidence-1",
    "src": "/images/People/Jason and Lucia/Jason_and_Lucia_09.jpg",
    "chapter": "underworld",
    "slot": "evidence",
    "order": 1,
    "category": "vehicle",
    "alt": "Jason and Lucia fleeing police on a motorbike",
    "focalPoint": {
      "x": 50,
      "y": 45
    },
    "title": "Pursuit"
  },
  {
    "id": "underworld-evidence-2",
    "src": "/images/People/Jason and Lucia/Jason_and_Lucia_02.jpg",
    "chapter": "underworld",
    "slot": "evidence",
    "order": 2,
    "category": "action",
    "alt": "Jason and Lucia armed inside an open bank vault",
    "focalPoint": {
      "x": 45,
      "y": 40
    },
    "title": "The vault"
  },
  {
    "id": "underworld-evidence-3",
    "src": "/images/People/Jason Duval/Jason_Duval_16.jpg",
    "chapter": "underworld",
    "slot": "evidence",
    "order": 3,
    "category": "action",
    "alt": "Jason firing through a shower of sparks",
    "focalPoint": {
      "x": 35,
      "y": 40
    },
    "title": "Crossfire"
  },
  {
    "id": "underworld-evidence-4",
    "src": "/images/People/Lucia Caminos/Lucia_Caminos_07.jpg",
    "chapter": "underworld",
    "slot": "evidence",
    "order": 4,
    "category": "vehicle",
    "alt": "Lucia leaning from a speeding car in a green-lit tunnel",
    "focalPoint": {
      "x": 55,
      "y": 40
    },
    "title": "The tunnel"
  },
  {
    "id": "underworld-evidence-5",
    "src": "/images/Places/Vice City/Vice_City_17.jpg",
    "chapter": "underworld",
    "slot": "evidence",
    "order": 5,
    "category": "action",
    "alt": "Police convoy crossing a bridge toward a waterfront mansion",
    "focalPoint": {
      "x": 50,
      "y": 55
    },
    "title": "Raid"
  },
  {
    "id": "underworld-evidence-6",
    "src": "/images/People/Jason Duval/Jason_Duval_11.jpg",
    "chapter": "underworld",
    "slot": "evidence",
    "order": 6,
    "category": "vehicle",
    "alt": "Jason leaning a superbike through police lights",
    "focalPoint": {
      "x": 45,
      "y": 45
    },
    "title": "Getaway"
  },
  {
    "id": "underworld-evidence-7",
    "src": "/images/Places/Ambrosia/Ambrosia_01.jpg",
    "chapter": "underworld",
    "slot": "evidence",
    "order": 7,
    "category": "vehicle",
    "alt": "Motorcycle club riding down a main street",
    "focalPoint": {
      "x": 55,
      "y": 55
    },
    "title": "The club"
  },
  {
    "id": "underworld-garage-fallback-1",
    "src": "/images/People/Jason Duval/1a2097aff4467-screenshotUrl.jpg",
    "chapter": "underworld",
    "slot": "garage-fallback",
    "order": 1,
    "category": "vehicle",
    "alt": "Tuned sports car with glowing tail lights at dusk",
    "focalPoint": {
      "x": 60,
      "y": 55
    }
  },
  {
    "id": "world-map-1",
    "src": "/images/Leonida_Map_Poster.jpg",
    "chapter": "world",
    "slot": "map",
    "order": 1,
    "category": "map",
    "alt": "Illustrated map of the state of Leonida",
    "focalPoint": {
      "x": 50,
      "y": 50
    }
  },
  {
    "id": "world-region-1",
    "src": "/images/Places/Vice City/Vice_City_08.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 1,
    "category": "environment",
    "alt": "Vice City entertainment district with a Ferris wheel at night",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "vice-city"
  },
  {
    "id": "world-region-2",
    "src": "/images/Places/Vice City/Vice_City_02.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 2,
    "category": "environment",
    "alt": "Rooftop view over hotel pools toward the beach",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "vice-city"
  },
  {
    "id": "world-region-3",
    "src": "/images/Places/Vice City/Vice_City_26.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 3,
    "category": "environment",
    "alt": "Aerial view of a resort pool surrounded by palms",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "vice-city"
  },
  {
    "id": "world-region-4",
    "src": "/images/Places/Leonida Keys/Leonida_Keys_01.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 4,
    "category": "environment",
    "alt": "Seaplane over the island chain and its long bridge",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "keys"
  },
  {
    "id": "world-region-5",
    "src": "/images/Places/Leonida Keys/Leonida_Keys_05.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 5,
    "category": "environment",
    "alt": "Boats crowding a sandbar party",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "keys"
  },
  {
    "id": "world-region-6",
    "src": "/images/Places/Leonida Keys/Leonida_Keys_03.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 6,
    "category": "environment",
    "alt": "The Rusty Anchor roadside bar",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "keys"
  },
  {
    "id": "world-region-7",
    "src": "/images/Places/Grassrivers/Grassrivers_05.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 7,
    "category": "environment",
    "alt": "Swamp camp with the Vice City skyline on the horizon",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "grassrivers"
  },
  {
    "id": "world-region-8",
    "src": "/images/Places/Grassrivers/Grassrivers_04.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 8,
    "category": "environment",
    "alt": "Trucks and a helicopter crossing flooded grassland",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "grassrivers"
  },
  {
    "id": "world-region-9",
    "src": "/images/Places/Grassrivers/Grassrivers_01.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 9,
    "category": "environment",
    "alt": "Locals posing on an airboat with an alligator",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "grassrivers"
  },
  {
    "id": "world-region-10",
    "src": "/images/Places/Port Gellhorn/Port_Gellhorn_06.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 10,
    "category": "environment",
    "alt": "Weathered town under an orange sky",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "port-gellhorn"
  },
  {
    "id": "world-region-11",
    "src": "/images/Places/Port Gellhorn/Port_Gellhorn_01.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 11,
    "category": "environment",
    "alt": "Starlet Motel sign at night",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "port-gellhorn"
  },
  {
    "id": "world-region-12",
    "src": "/images/Places/Port Gellhorn/Port_Gellhorn_04.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 12,
    "category": "environment",
    "alt": "Neon cabaret signs over a wet parking lot",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "port-gellhorn"
  },
  {
    "id": "world-region-13",
    "src": "/images/Places/Ambrosia/Ambrosia_04.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 13,
    "category": "environment",
    "alt": "Industrial horizon burning gold at sunset",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "ambrosia"
  },
  {
    "id": "world-region-14",
    "src": "/images/Places/Ambrosia/Ambrosia_06.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 14,
    "category": "environment",
    "alt": "Mud-covered revellers at a truck meet",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "ambrosia"
  },
  {
    "id": "world-region-15",
    "src": "/images/Places/Ambrosia/Ambrosia_02.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 15,
    "category": "environment",
    "alt": "Night view over the industrial town",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "ambrosia"
  },
  {
    "id": "world-region-16",
    "src": "/images/Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_04.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 16,
    "category": "environment",
    "alt": "Road winding through a red rock canyon",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "mount-kalaga"
  },
  {
    "id": "world-region-17",
    "src": "/images/Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_06.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 17,
    "category": "environment",
    "alt": "Kayaker paddling beneath a steel rail bridge",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "mount-kalaga"
  },
  {
    "id": "world-region-18",
    "src": "/images/Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_02.jpg",
    "chapter": "world",
    "slot": "region",
    "order": 18,
    "category": "environment",
    "alt": "Red helicopter above forested hills",
    "focalPoint": {
      "x": 50,
      "y": 50
    },
    "group": "mount-kalaga"
  },
  {
    "id": "world-wild-1",
    "src": "/images/Places/Leonida Keys/Leonida_Keys_04.jpg",
    "chapter": "world",
    "slot": "wild",
    "order": 1,
    "category": "environment",
    "alt": "Divers and a sea turtle over a coral reef",
    "focalPoint": {
      "x": 50,
      "y": 60
    },
    "title": "Below the Keys"
  },
  {
    "id": "world-wild-2",
    "src": "/images/Places/Leonida Keys/Leonida_Keys_06.jpg",
    "chapter": "world",
    "slot": "wild",
    "order": 2,
    "category": "environment",
    "alt": "Green iguana basking on a branch above the sea",
    "focalPoint": {
      "x": 72,
      "y": 45
    },
    "title": "Locals"
  },
  {
    "id": "world-wild-3",
    "src": "/images/Places/Grassrivers/Grassrivers_08.jpg",
    "chapter": "world",
    "slot": "wild",
    "order": 3,
    "category": "environment",
    "alt": "Alligator eyes watching a boat at night",
    "focalPoint": {
      "x": 45,
      "y": 70
    },
    "title": "Night shift"
  },
  {
    "id": "world-wild-4",
    "src": "/images/Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_05.jpg",
    "chapter": "world",
    "slot": "wild",
    "order": 4,
    "category": "environment",
    "alt": "Wild cats and deer drinking at a forest pool",
    "focalPoint": {
      "x": 35,
      "y": 60
    },
    "title": "Kalaga morning"
  },
  {
    "id": "world-wild-5",
    "src": "/images/Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_01.jpg",
    "chapter": "world",
    "slot": "wild",
    "order": 5,
    "category": "environment",
    "alt": "Dirt bikes racing past old silos",
    "focalPoint": {
      "x": 40,
      "y": 50
    },
    "title": "Off the grid"
  },
  {
    "id": "finale-backdrop-1",
    "src": "/images/People/Jason and Lucia/Jason_and_Lucia_16.jpg",
    "chapter": "finale",
    "slot": "backdrop",
    "order": 1,
    "category": "environment",
    "alt": "A parked car on a hill beneath an old tree, looking at the city at sunset",
    "focalPoint": {
      "x": 40,
      "y": 60
    },
    "character": "both"
  }
];
