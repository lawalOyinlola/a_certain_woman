import { seedFromString, shuffleSeeded } from "@/lib/shuffle";

export type ACWProgramItem = { time: string; item: string };

export type ACWEventVideo = {
  src: string;
  poster?: string;
  duration?: string;
  title?: string;
};

export type ACWEvent = {
  id: string;
  date: string;
  dateISO: string;
  endDateISO?: string;
  title: string;
  subtitle: string;
  theme?: string;
  tags?: string[];
  venue?: string;
  location: string;
  cover: string;
  blurb: string;
  photos: string[];
  videos?: ACWEventVideo[];
  speakers: string[];
  program: ACWProgramItem[];
};

const launchPhotos = [
  "KCS_3444",
  "KCS_3453",
  "KCS_3458",
  "KCS_3463",
  "KCS_3465",
  "KCS_3473",
  "KCS_3486",
  "KCS_3508",
  "KCS_3512",
  "KCS_3535",
  "KCS_3545",
  "KCS_3558",
  "KCS_3570",
  "KCS_3574",
  "KCS_3582",
  "KCS_3592",
  "KCS_3639",
  "KCS_3653",
  "KCS_3658",
  "KCS_3661",
  "KCS_3676",
  "KCS_3680",
  "KCS_3681",
  "KCS_3690",
  "KCS_3695",
  "KCS_3703",
  "KCS_3710",
  "KCS_3716",
  "KCS_3723",
  "KCS_3724",
  "KCS_3738",
  "KCS_3750",
  "KCS_3754",
  "KCS_3756",
  "KCS_3760",
  "KCS_3774",
].map((n) => `/media/ACW_launch/${n}.avif`);

const crownTablePhotos = [
  "KCS_2021",
  "KCS_2030",
  "KCS_2037",
  "KCS_2038",
  "KCS_2048",
  "KCS_2051",
  "KCS_2068",
  "KCS_2075",
  "KCS_2091",
  "KCS_2110",
  "KCS_2120",
  "KCS_2146",
  "KCS_2171",
  "KCS_2177",
  "KCS_2183",
  "KCS_2195",
  "KCS_2197",
  "KCS_2198",
  "KCS_2208",
  "KCS_2212",
  "KCS_2216",
  "KCS_2241",
  "KCS_2259",
  "KCS_2272",
  "KCS_2289",
  "KCS_2306",
  "KCS_2317",
  "KCS_2378",
  "KCS_2443",
  "KCS_3455",
].map((n) => `/media/Crown_Table/${n}.avif`);

const faithFlowersPhotos = [
  "KCS_9594",
  "KCS_9412",
  "KCS_9414",
  "KCS_9480",
  "KCS_9501",
  "KCS_9523",
  "KCS_9530",
  "KCS_9531",
  "KCS_9532",
  "KCS_9545",
  "KCS_9549",
  "KCS_9557",
  "KCS_9561",
  "KCS_9562",
  "KCS_9573",
  "KCS_9576",
  "KCS_9585",
  "KCS_9590",
  "KCS_9598",
  "KCS_9605",
  "KCS_9608",
  "KCS_9626",
  "KCS_9632",
  "KCS_9634",
  "KCS_9635",
  "KCS_9637",
  "KCS_9639",
  "KCS_9643",
  "KCS_9644",
  "KCS_9674",
  "KCS_9743",
  "KCS_9770",
  "KCS_9784",
  "KCS_9791",
  "KCS_9794",
  "KCS_9842",
].map((n) => `/media/Faith_and_Flowers/${n}.avif`);

const fruitfulWomanPhotos = [
  "IMG_0065",
  "IMG_0068",
  "IMG_0075",
  "IMG_0080",
  "IMG_0088",
  "IMG_0091",
  "IMG_0105",
  "IMG_0108",
  "IMG_0113",
  "IMG_0118",
  "IMG_0119",
  "IMG_0126",
  "IMG_0128",
  "IMG_0130",
  "IMG_0134",
  "IMG_0139",
  "IMG_0151",
  "IMG_0155",
  "IMG_0164",
  "IMG_0166",
  "IMG_0167",
  "IMG_0169",
  "IMG_0173",
  "IMG_0177",
  "IMG_0181",
  "IMG_0204",
  "IMG_0209",
  "IMG_0218",
  "IMG_0239",
  "IMG_0244",
  "IMG_0246",
  "IMG_0251",
  "IMG_0261",
  "IMG_0269",
  "IMG_0272",
  "IMG_0275",
  "IMG_0292",
  "IMG_0304",
  "IMG_0313",
  "IMG_0315",
  "IMG_0317",
  "IMG_0322",
].map((n) => `/media/Faith_and_Flowers_II/${n}.avif`);

const mothersDayPhotos = [
  "KCS_4982",
  "KCS_4987",
  "KCS_4989",
  "KCS_4991",
  "KCS_4993",
  "KCS_4999",
  "KCS_5002",
  "KCS_5007",
  "KCS_5022",
  "KCS_5038",
  "KCS_5041",
  "KCS_5050",
  "KCS_5055",
  "KCS_5057",
  "KCS_5061",
  "KCS_5067",
  "KCS_5069",
  "KCS_5073",
  "KCS_5098",
  "KCS_5112",
  "KCS_5157",
  "KCS_5158",
  "KCS_5160",
  "KCS_5162",
].map((n) => `/media/mothers_day_she_is_seen/${n}.avif`);

// The launch ran across three days; these are the two that were photographed.
// Kept as separate lists so the running order stays obvious, then joined in
// day order so the gallery reads chronologically.
const menWhoStandDay1Photos = [
  "KCS_2706",
  "KCS_2712",
  "KCS_2720",
  "KCS_2724",
  "KCS_2728",
  "KCS_2731",
  "KCS_2732",
  "KCS_2760",
  "KCS_2815",
  "KCS_2823",
  "KCS_2907",
  "KCS_2913",
  "KCS_2927",
  "KCS_2965",
  "KCS_2970",
  "KCS_2975",
  "KCS_2979",
].map((n) => `/media/a_man_who_stands/day1/${n}.avif`);

const menWhoStandDay2Photos = [
  "KCS_3017",
  "KCS_3029",
  "KCS_3033",
  "KCS_3071",
  "KCS_3085",
  "KCS_3104",
  "KCS_3110",
  "KCS_3119",
  "KCS_3133",
  "KCS_3153",
  "KCS_3168",
  "KCS_3170",
  "KCS_3178",
  "KCS_3185",
  "KCS_3194",
  "KCS_3210",
  "KCS_3215",
  "KCS_3235",
  "KCS_3239",
  "KCS_3244",
  "KCS_3249",
  "KCS_3251",
].map((n) => `/media/a_man_who_stands/day2/${n}.avif`);

const menWhoStandPhotos = [
  ...menWhoStandDay1Photos,
  ...menWhoStandDay2Photos,
];

const RAW_EVENTS: ACWEvent[] = [
  {
    id: "acw-launch-2026",
    date: "February 14, 2026",
    dateISO: "2026-02-14",
    title: "Healed & Held",
    subtitle: "The Official Launch & Summit",
    theme: "God's grace in every season",
    venue: "The Church of Jesus Christ of Latter-day Saints.",
    location: "Freetown, Sierra Leone",
    cover: "/media/ACW_launch/KCS_3486.avif",
    blurb:
      "The room where it all began. Our official launch and summit, gathered under one theme: healing is possible, purpose is still alive, and no season is wasted in the hands of God. A day of worship, reflection, teaching, and the quiet unveiling of A Certain Woman: restoring hearts, reclaiming crowns, raising women who are healed, whole, and ready to serve.",
    photos: launchPhotos,
    videos: [
      {
        src: "/media/ACW_launch/VIDEO-2026-08-08-19-15-58.mp4",
        poster: "/media/ACW_launch/KCS_3444.avif",
        title: "Healed & Held · Recap",
      },
    ],
    speakers: [],
    program: [],
  },
  {
    id: "crown-table-spotlight-2026",
    date: "March 28, 2026",
    dateISO: "2026-03-28",
    title: "The Crown Table",
    subtitle: "Spotlight Breakfast",
    theme: "Honoring her bloom · crowned in her season",
    tags: ["Edition I"],
    venue: "The Country Lodge Hotel",
    location: "Freetown, Sierra Leone",
    cover: "/media/Crown_Table/KCS_2120.avif",
    blurb:
      "One of our signature fellowship experiences. An intimate table where women gather to share, to heal, and to be reminded that they are daughters of worth, dignity, and divine assignment. Conversations, mentorship, prayer, sisterhood; burdens gently laid down, crowns spiritually lifted, women empowered to rise with confidence, wisdom, and grace.",
    photos: crownTablePhotos,
    videos: [
      {
        src: "/media/Crown_Table/Spotlight_breakfast_series.mp4",
        poster: "/media/Crown_Table/KCS_2030.avif",
        title: "Spotlight Breakfast Series",
      },
    ],
    speakers: [],
    program: [],
  },
  {
    id: "faith-and-flowers-2026",
    date: "April 25, 2026",
    dateISO: "2026-04-25",
    title: "Faith & Flowers",
    subtitle: "A Sacred Wellness Brunch",
    theme: "Pause · Breathe · Bloom",
    tags: ["Edition I"],
    venue: "The Lead",
    location: "Freetown, Sierra Leone",
    cover: "/media/Faith_and_Flowers/KCS_9594.avif",
    blurb:
      "A refreshing, beautifully curated experience that gathers spiritual reflection, creativity, and emotional renewal at one table. Through faith conversations, prayer, floral moments, and intentional fellowship, a quiet invitation to pause, breathe, bloom, and return to yourself. Just like flowers bloom in their appointed season, healing, growth, and beauty are still possible through God's grace.",
    photos: faithFlowersPhotos,
    videos: [
      {
        src: "/media/Faith_and_Flowers/VIDEO-2026-05-06-13-53-18.mp4",
        poster: "/media/Faith_and_Flowers/KCS_9573.avif",
        title: "Faith & Flowers · Recap",
      },
    ],
    speakers: [],
    program: [],
  },
  {
    id: "mothers-day-shes-seen-2026",
    date: "May 10, 2026",
    dateISO: "2026-05-10",
    title: "She is Seen",
    subtitle: "A Mother's Day Celebration",
    theme: "Honoring the women who carry us",
    tags: ["Outreach"],
    venue: "Susan's Bay",
    location: "Freetown, Sierra Leone",
    cover: "/media/mothers_day_she_is_seen/KCS_5067.avif",
    blurb:
      "A Mother's Day held in the heart of Susan's Bay, for the mothers who give quietly and are too rarely seen. A morning of honor, encouragement, and care, carrying dignity to women who pour out for their children and communities every day. Because she is seen, she is valued, and she is loved.",
    photos: mothersDayPhotos,
    videos: [
      {
        src: "/media/mothers_day_she_is_seen/VIDEO-2026-05-21-10-21-26.mp4",
        poster: "/media/mothers_day_she_is_seen/KCS_4989.avif",
        title: "She is Seen · Recap",
      },
    ],
    speakers: [],
    program: [],
  },
  {
    id: "men-who-stand-launch-2026",
    date: "June 19–21, 2026",
    dateISO: "2026-06-19",
    endDateISO: "2026-06-21",
    title: "Men Who Stand",
    subtitle: "The Launch",
    theme: "Restoring strength. Redefining manhood. Building legacy.",
    tags: ["Launch"],
    location: "Freetown, Sierra Leone",
    cover: "/media/a_man_who_stands/day1/KCS_2907.avif",
    blurb:
      "A three-day celebration marking the launch of Men Who Stand, anchored in one verse: “Be on your guard; stand firm in the faith; be courageous; be strong” (1 Corinthians 16:13). Three days for men who are willing to heal, to be present, and to build something different. Honesty, faith, and the quiet work of becoming a man of character, legacy, and purpose.",
    photos: menWhoStandPhotos,
    videos: [
      {
        src: "/media/a_man_who_stands/VIDEO-2026-06-17-19-31-46.mp4",
        // Distinct frames per clip: without a poster all three fell back to
        // the event cover, so the film row read as the same image three times.
        poster: "/media/a_man_who_stands/day2/KCS_3104.avif",
        title: "Men Who Stand · The Podcast — Ep. 1",
      },
      {
        src: "/media/a_man_who_stands/VIDEO-2026-06-19-19-10-54.mp4",
        poster: "/media/a_man_who_stands/day1/KCS_2732.avif",
        title: "Men Who Stand · The Podcast — Ep. 2",
      },
      {
        src: "/media/a_man_who_stands/VIDEO-2026-06-24-16-35-47.mp4",
        poster: "/media/a_man_who_stands/day2/KCS_3235.avif",
        title: "Men Who Stand · Recap",
      },
    ],
    speakers: [],
    program: [],
  },
  {
    id: "faith-and-flowers-fruitful-woman-2026",
    date: "October 31, 2026",
    dateISO: "2026-10-31",
    title: "Faith & Flowers",
    subtitle: "The Fruitful Woman",
    theme: "A celebration of abundance, grace & growth",
    tags: ["Edition II"],
    location: "Freetown, Sierra Leone",
    cover: "/media/Faith_and_Flowers_II/IMG_0322.avif",
    blurb:
      "Faith & Flowers returned for its second edition with The Fruitful Woman, an intimate faith, feelings and fashion experience exploring what it means to become rooted, whole, and fruitful. Women came dressed in the colours of a garden and gathered around tables of flowers, fruit, and candlelight. There was honest conversation, worship, and prayer, with small flames held close and long embraces across the room. A morning to pause, breathe, and grow, because “those that be planted in the house of the Lord shall flourish in the courts of our God” (Psalm 92:13).",
    photos: fruitfulWomanPhotos,
    videos: [
      {
        src: "/media/Faith_and_Flowers_II/faith_and_flowers_40s.mp4",
        poster: "/media/Faith_and_Flowers_II/IMG_0075.avif",
        title: "The Fruitful Woman · Recap",
      },
    ],
    speakers: [],
    program: [],
  },
];

/**
 * Galleries read as a mix rather than a run of consecutive frames from the
 * photographer's card, which is how they arrive and which makes a set look
 * mechanical: several near-identical shots of one moment land side by side.
 *
 * Seeded by event id, so the order is identical on the server and the client
 * (shuffling with Math.random would break hydration) and stays put between
 * builds — a visitor returning to a gallery finds it as they left it.
 */
export const EVENTS: ACWEvent[] = RAW_EVENTS.map((event) => ({
  ...event,
  photos: shuffleSeeded(event.photos, seedFromString(event.id)),
}));

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function endOfEventDate(e: ACWEvent): Date {
  const iso = e.endDateISO ?? e.dateISO;
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function isUpcoming(e: ACWEvent, now: Date = new Date()): boolean {
  const today = startOfDay(now);
  return endOfEventDate(e) >= today;
}

export function getUpcomingEvents(now: Date = new Date()): ACWEvent[] {
  return EVENTS.filter((e) => isUpcoming(e, now)).sort((a, b) =>
    a.dateISO.localeCompare(b.dateISO),
  );
}

export function getPastEvents(now: Date = new Date()): ACWEvent[] {
  return EVENTS.filter((e) => !isUpcoming(e, now)).sort((a, b) =>
    b.dateISO.localeCompare(a.dateISO),
  );
}

export function getEventStatus(
  e: ACWEvent,
  now: Date = new Date(),
): "PAST" | "NEXT" | "UPCOMING" {
  if (!isUpcoming(e, now)) return "PAST";
  const upcoming = getUpcomingEvents(now);
  return upcoming[0]?.id === e.id ? "NEXT" : "UPCOMING";
}

export type EventBadgeState = "today" | "upcoming" | "past";

export function getEventBadgeState(
  eventId: string,
  now: Date = new Date(),
): { state: EventBadgeState; label: string } {
  const event = EVENTS.find((e) => e.id === eventId);
  if (!event) return { state: "past", label: "" };

  const today = startOfDay(now);
  const [y, m, d] = event.dateISO.split("-").map(Number);
  const startDay = new Date(y, (m ?? 1) - 1, d ?? 1);
  const endDay = endOfEventDate(event);

  // After the event has fully passed: show nothing.
  if (today.getTime() > endDay.getTime()) return { state: "past", label: "" };

  // During the event (single or multi-day): happening now.
  if (today.getTime() >= startDay.getTime())
    return { state: "today", label: "Happening Now" };

  // Before the event: show the start date.
  const label = startDay.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
  });
  return { state: "upcoming", label };
}
