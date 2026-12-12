// Add new events to the top of this list.
// `start` / `end` are ISO dates in IST. If any event's `start` is in the future,
// the site shows a live countdown and register / add-to-calendar buttons for it.

export type ChapterEvent = {
  id: string
  title: string
  start: string // e.g. '2026-02-05T10:00:00+05:30'
  end: string
  dateLabel: string
  location: string
  summary: string
  /** Photos in public/events/. Up to two show on the card. Keep each under ~250 KB. */
  images?: { src: string; alt: string }[]
  segments?: { name: string; what: string }[]
  registerUrl?: string
}

export const events: ChapterEvent[] = [
  {
    id: 'ieee-hub-congress',
    title: 'IEEE HUB Congress',
    start: '2026-03-14T09:00:00+05:30',
    end: '2026-03-14T16:00:00+05:30',
    dateLabel: '14 March 2026',
    location: 'Sri Sairam Engineering College, Chennai',
    summary:
      "IEEE Madras Section's Student Branch Officers' Meet, run by its Student Activities Committee. Our team represented the chapter and came back with certificates.",
    images: [{ src: 'events/hub-congress.jpg', alt: 'TEMS SRM members holding certificates at the IEEE HUB Congress, Sri Sairam Engineering College' }],
  },
  {
    id: 'ieeextreme-20',
    title: 'IEEEXtreme 20.0',
    // IEEEXtreme runs 24 hours from 00:00 UTC (05:30 IST).
    start: '2026-10-31T05:30:00+05:30',
    end: '2026-11-01T05:30:00+05:30',
    dateLabel: '31 October 2026',
    location: 'SRM IST, Kattankulathur',
    summary:
      "IEEE's global 24-hour programming contest. We ran an on-campus venue at SRM, where teams coded straight through the night against teams from around the world.",
    segments: [
      { name: '24 hours', what: 'One continuous round, start to finish' },
      { name: 'Teams of up to three', what: 'IEEE student members only' },
      { name: 'Global leaderboard', what: 'Ranked live against teams worldwide' },
      { name: 'On campus', what: 'Hosted at SRM with proctors on site' },
    ],
  },
  {
    id: 'pitch-perfect-2',
    title: 'Pitch Perfect 2.0',
    start: '2026-02-05T10:00:00+05:30',
    end: '2026-02-06T16:00:00+05:30',
    dateLabel: '5–6 February 2026',
    location: 'SRM IST, Kattankulathur',
    summary:
      'A two-day program where teams find a real problem, build a startup idea around it and turn it into a structured pitch deck.',
    segments: [
      { name: 'Numbers That Speak', what: 'Market sizing you can defend' },
      { name: 'Money Talks', what: 'Unit economics and how founders get paid' },
      { name: 'Validation Sprint', what: 'Calling real people to test the idea' },
      { name: 'Pitch Roulette', what: 'Round-robin pitching, rated by peers' },
    ],
    registerUrl: 'https://konfhub.com/pitchperfect20',
    images: [
      { src: 'events/pitch-perfect-2-a.jpg', alt: 'Pitch Perfect 2.0 participants together in front of the event screen' },
      { src: 'events/pitch-perfect-2-b.jpg', alt: 'Pitch Perfect 2.0 group photo' },
    ],
  },
  {
    id: 'pitch-perfect-1',
    title: 'Pitch Perfect 1.0',
    start: '2024-09-02T10:00:00+05:30',
    end: '2024-09-03T16:00:00+05:30',
    dateLabel: '2–3 September 2024',
    location: 'SRM IST, Kattankulathur',
    summary:
      'The first edition: expert talks, team-built pitch decks and mentoring from young professionals, built around validating before building.',
    images: [
      { src: 'events/pitch-perfect-1-a.jpg', alt: 'Pitch Perfect 1.0 participants in front of the event screen' },
      { src: 'events/pitch-perfect-1-b.jpg', alt: 'Pitch Perfect 1.0 winners with their certificates and prize cheque' },
    ],
  },
  {
    id: 'inauguration',
    title: 'Chapter inauguration',
    start: '2024-08-20T10:00:00+05:30',
    end: '2024-08-20T13:00:00+05:30',
    dateLabel: '20 August 2024',
    location: 'Ramanujan Hall, SRM IST, Kattankulathur',
    summary:
      'IEEE TEMS SRM opened as an official IEEE student branch chapter, organised by the Department of Computing Technologies. Guests: Dr. P. Sakthivel, Chairman of IEEE Madras Section, and Mr. Vinish Sivasankaran, Cloud Engineer at SIFY.',
  },
]
