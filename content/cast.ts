/**
 * The cast. Biographies are short fan paraphrases; criminal ratings and
 * relationship lines are this fan project's own, not data from the game.
 */
export interface CastMember {
  id: string;
  /** Archive album that holds this person's stills. */
  album: string;
  name: string;
  /** Overrides the first name in the giant lettering. */
  lettering?: string;
  /** Which still of the album fronts the file (zero-based). */
  portrait?: number;
  alias: string;
  bio: string;
  /** 1-5 devil faces; 0 means entirely innocent. */
  menace: 0 | 1 | 2 | 3 | 4 | 5;
  ties: { emoji: string; label: string }[];
  spoiler?: boolean;
  /** Scroll reveal artwork: a frame, its pixel-aligned cutout and where the subject sits. */
  reveal: { src: string; cutout: string; focus: number; side: "left" | "right"; /** Show small sources whole instead of cropping. */ fit?: "contain" };
}

export const cast: readonly CastMember[] = [
  {
    id: "jason",
    album: "jason-duval",
    name: "Jason Duval",
    portrait: 1,
    alias: "The drifter",
    bio: "Grew up around grifters, tried the Army, and ended up running errands for smugglers in the Keys.",
    menace: 3,
    ties: [{ emoji: "❤️", label: "Lucia — all in" }, { emoji: "🤝", label: "Cal — old friend" }, { emoji: "💼", label: "Brian — boss and landlord" }],
    reveal: { src: "/images/People/Jason Duval/Jason_Duval_02.jpg", cutout: "/images/cutouts/jason-truck-cutout.webp", focus: 36, side: "left" },
  },
  {
    id: "lucia",
    album: "lucia-caminos",
    name: "Lucia Caminos",
    alias: "The planner",
    bio: "Taught to fight as a child, fresh out of Leonida Penitentiary and done waiting for luck.",
    menace: 3,
    ties: [{ emoji: "❤️‍🔥", label: "Jason — partner in everything" }, { emoji: "🕊️", label: "Her mother's dream of a good life" }],
    reveal: { src: "/images/People/Lucia Caminos/Lucia_Caminos_14.jpg", cutout: "/images/cutouts/lucia-night-lights-cutout.webp", focus: 34, side: "left" },
  },
  {
    id: "cal",
    album: "cal-hampton",
    name: "Cal Hampton",
    alias: "The listener",
    bio: "Happiest at home with a beer and a police scanner. Trusts radio static more than people.",
    menace: 2,
    ties: [{ emoji: "🤝", label: "Jason — ride along" }, { emoji: "😒", label: "Authority — never" }],
    reveal: { src: "/images/People/Cal Hampton/Cal_Hampton_01.jpg", cutout: "/images/cutouts/cal-cast-cutout.webp", focus: 69, side: "right" },
  },
  {
    id: "boobie",
    album: "boobie-ike",
    name: "Boobie Ike",
    alias: "The mogul",
    bio: "A Vice City institution who turned street money into property, a club and a recording studio.",
    menace: 3,
    ties: [{ emoji: "💰", label: "Dre'Quan — business partner" }, { emoji: "🎤", label: "Real Dimez — investment" }],
    reveal: { src: "/images/People/Boobie Ike/Boobie_Ike_02.jpg", cutout: "/images/cutouts/boobie-cast-cutout.webp", focus: 34, side: "left" },
  },
  {
    id: "drequan",
    album: "drequan-priest",
    name: "Dre'Quan Priest",
    alias: "The hustler",
    bio: "Moved from the corner to the studio with Only Raw Records. Still counts like he never left.",
    menace: 2,
    ties: [{ emoji: "🤝", label: "Boobie — backer" }, { emoji: "⭐", label: "Real Dimez — his act" }],
    reveal: { src: "/images/People/DreQuan Priest/DreQuan_Priest_02.jpg", cutout: "/images/cutouts/drequan-cast-cutout.webp", focus: 71, side: "right" },
  },
  {
    id: "dimez",
    album: "real-dimez",
    name: "Real Dimez",
    lettering: "Dimez",
    alias: "The headline",
    bio: "Bae-Luxe and Roxy: two voices, one feed, and every follower is leverage.",
    menace: 2,
    ties: [{ emoji: "👯", label: "Each other — ride or die" }, { emoji: "📈", label: "Dre'Quan — the label" }],
    reveal: { src: "/images/People/Real Dimez/Real_Dimez_04.jpg", cutout: "/images/cutouts/dimez-cast-cutout.webp", focus: 48, side: "left" },
  },
  {
    id: "raul",
    album: "raul-bautista",
    name: "Raul Bautista",
    alias: "The professional",
    bio: "A veteran bank robber hunting for a crew willing to aim higher than he already does.",
    menace: 5,
    ties: [{ emoji: "🏦", label: "Jason & Lucia — recruits" }, { emoji: "🐍", label: "Trust him carefully" }],
    reveal: { src: "/images/People/Raul Bautista/Raul_Bautista_03.jpg", cutout: "/images/cutouts/raul-cast-cutout.webp", focus: 63, side: "right" },
  },
  {
    id: "brian",
    album: "brian-heder",
    name: "Brian Heder",
    alias: "The landlord",
    bio: "A smuggler from the golden age who runs a boat yard with his third wife, Lori.",
    menace: 4,
    ties: [{ emoji: "💍", label: "Lori — third time" }, { emoji: "🪝", label: "Jason — on the hook" }],
    reveal: { src: "/images/People/Brian Heder/Brian_Heder_03.jpg", cutout: "/images/cutouts/brian-cast-cutout.webp", focus: 54, side: "left" },
  },
  {
    id: "niko",
    album: "niko-bellic",
    name: "Niko Bellic",
    alias: "The hitman",
    bio: "The man who once tried to leave it all behind in Liberty City, older and greyer, back for a late cameo credited only as “The Hitman”.",
    menace: 5,
    ties: [{ emoji: "🗽", label: "Liberty City — the old life" }, { emoji: "🎯", label: "Strictly business" }],
    spoiler: true,
    reveal: { src: "/images/People/Niko Bellic/Niko_Bellic_03.jpg", cutout: "/images/cutouts/niko-cast-cutout.webp", focus: 52, side: "right" },
  },
  {
    id: "tomas",
    album: "tomas-caminos",
    name: "Tomás Caminos",
    alias: "The reason",
    bio: "Jason and Lucia's baby son. Everything they risk is for the day they can bring him home.",
    menace: 0,
    ties: [{ emoji: "🤱", label: "Lucia — mum" }, { emoji: "🍼", label: "Jason — dad" }],
    spoiler: true,
    reveal: { src: "/images/People/Tomas Caminos/Tomas_Caminos_01.jpg", cutout: "/images/cutouts/tomas-cast-cutout.webp", focus: 45, side: "left", fit: "contain" },
  },
];
