export const EVENTS = [
  {
    slug: "boise-town-hall",
    title: "Boise Town Hall: A Judge Listens.",
    date: "2026-03-12",
    month: "Mar",
    day: "12",
    time: "6:30 PM MST",
    duration: "90 min",
    city: "Boise, ID",
    location: "Boise Public Library — Marion Bingham Room",
    address: "715 S Capitol Blvd, Boise, ID 83702",
    excerpt:
      "Open Q&A with Marcus — bring questions on the bench, the Constitution, or the district.",
    tag: "Town Hall",
    image: "https://picsum.photos/seed/event-boise-townhall-davis/1200/900",
    body: [
      "Join Marcus for the largest town hall of the campaign. After short opening remarks, the floor is yours — no scripted questions, no time limits beyond the room's own.",
      "Doors open at 6:00 PM with light coffee and refreshments. Marcus speaks at 6:30, followed by an open Q&A and one-on-one time afterwards.",
      "Free and open to all registered Idaho voters in the Fourth District. RSVP helps us with seating but is not required.",
    ],
    schedule: [
      { time: "6:00 PM", title: "Doors open · refreshments" },
      { time: "6:30 PM", title: "Opening remarks from Marcus" },
      { time: "6:45 PM", title: "Open audience Q&A" },
      { time: "8:00 PM", title: "Meet & greet" },
    ],
  },
  {
    slug: "mountain-home-coffee",
    title: "Coffee in Mountain Home.",
    date: "2026-03-18",
    month: "Mar",
    day: "18",
    time: "8:00 AM MST",
    duration: "60 min",
    city: "Mountain Home, ID",
    location: "Mountain Cup Coffee",
    address: "180 N 2nd East St, Mountain Home, ID 83647",
    excerpt:
      "Small-group coffee for Elmore County voters. Casual, candid conversation with the candidate.",
    tag: "Meet & Greet",
    image: "https://picsum.photos/seed/event-mountain-home-coffee/1200/900",
    body: [
      "A casual hour to meet Marcus over coffee. Bring a question or just come listen.",
      "Limited to ~30 attendees so the conversation stays personal. First come, first served.",
    ],
    schedule: [
      { time: "8:00 AM", title: "Coffee · informal introductions" },
      { time: "8:15 AM", title: "Brief remarks from Marcus" },
      { time: "8:30 AM", title: "Round-the-room conversation" },
    ],
  },
  {
    slug: "mccall-fireside",
    title: "Fireside Chat — McCall.",
    date: "2026-03-25",
    month: "Mar",
    day: "25",
    time: "7:00 PM MST",
    duration: "75 min",
    city: "McCall, ID",
    location: "Shore Lodge — Aspen Room",
    address: "501 W Lake St, McCall, ID 83638",
    excerpt:
      "An evening with Valley County voters. Focused conversation on rural courts and the rule of law.",
    tag: "Fireside",
    image: "https://picsum.photos/seed/event-mccall-fireside-davis/1200/900",
    body: [
      "Fireside-style conversation focused on issues that matter to rural communities — magistrate access, juvenile cases, and confidence in the courts.",
      "Includes a moderated portion followed by open Q&A.",
    ],
    schedule: [
      { time: "7:00 PM", title: "Welcome · seating" },
      { time: "7:15 PM", title: "Moderated conversation" },
      { time: "8:00 PM", title: "Open Q&A" },
    ],
  },
  {
    slug: "kuna-doorknock",
    title: "Kuna Door-Knock Saturday.",
    date: "2026-04-04",
    month: "Apr",
    day: "04",
    time: "9:30 AM MST",
    duration: "3 hrs",
    city: "Kuna, ID",
    location: "Kuna Community Garden — meet point",
    address: "Avalon St & W 1st St, Kuna, ID 83634",
    excerpt:
      "Half-day canvass with the team. We'll provide turf, lit, training, and snacks — bring comfortable shoes.",
    tag: "Volunteer",
    image: "https://picsum.photos/seed/event-kuna-canvass-davis/1200/900",
    body: [
      "Our biggest canvass weekend of March. Volunteers in teams of two walk pre-mapped turf with conversation guides — no political training required.",
      "Light breakfast at the meet point, plus a debrief lunch back at the garden when we return.",
    ],
    schedule: [
      { time: "9:30 AM", title: "Check-in · breakfast · training" },
      { time: "10:00 AM", title: "Walk turf in pairs" },
      { time: "12:30 PM", title: "Return · debrief · lunch" },
    ],
  },
  {
    slug: "eagle-meet-marcus",
    title: "Meet Marcus — Eagle.",
    date: "2026-04-11",
    month: "Apr",
    day: "11",
    time: "5:30 PM MST",
    duration: "120 min",
    city: "Eagle, ID",
    location: "Eagle Senior Center",
    address: "312 E State St, Eagle, ID 83616",
    excerpt:
      "Reception with Eagle and surrounding-area voters. Light food, conversation, and short remarks.",
    tag: "Reception",
    image: "https://picsum.photos/seed/event-eagle-reception-davis/1200/900",
    body: [
      "A relaxed evening reception. Walk in, grab a plate, and meet Marcus along with other volunteers and supporters from the area.",
    ],
    schedule: [
      { time: "5:30 PM", title: "Doors open · light dinner" },
      { time: "6:15 PM", title: "Short remarks" },
      { time: "6:45 PM", title: "Open conversation" },
    ],
  },
  {
    slug: "cascade-rural-voices",
    title: "Rural Voices Forum — Cascade.",
    date: "2026-04-19",
    month: "Apr",
    day: "19",
    time: "6:00 PM MST",
    duration: "90 min",
    city: "Cascade, ID",
    location: "Cascade Community Hall",
    address: "105 N Front St, Cascade, ID 83611",
    excerpt:
      "Panel-style listening session focused on access to justice in Idaho's rural counties.",
    tag: "Forum",
    image: "https://picsum.photos/seed/event-cascade-forum-davis/1200/900",
    body: [
      "A listening session, not a stump speech. Marcus joins a moderated panel of community leaders to hear what rural Idaho needs from its courts.",
    ],
    schedule: [
      { time: "6:00 PM", title: "Welcome · seating" },
      { time: "6:10 PM", title: "Panel discussion" },
      { time: "7:00 PM", title: "Audience Q&A" },
    ],
  },
];

export function getEventBySlug(slug) {
  return EVENTS.find((e) => e.slug === slug);
}

export function getRelatedEvents(slug, count = 3) {
  return EVENTS.filter((e) => e.slug !== slug).slice(0, count);
}
