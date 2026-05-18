export const NEWS = [
  {
    slug: "what-a-district-judge-does",
    title: "What a Fourth District Judge actually does — in plain English.",
    date: "Feb 14, 2026",
    readTime: "5 min read",
    category: "Explainer",
    image: "https://picsum.photos/seed/news-explainer-courtroom/1600/900",
    excerpt:
      "Felonies. Civil disputes. Magistrate appeals. The work is broader and quieter than most voters realize. Here's the actual day-to-day.",
    body: [
      "Most voters meet a judge only on jury duty. That's a narrow window into a job that touches almost every part of how the law lands in everyday life.",
      "A Fourth District judge presides over felony criminal cases — drug trafficking, fraud, violent crime — as well as the kinds of civil disputes that decide whether a small business survives, a contract is honored, or a family's property line stays where the deed says it does.",
      "They also hear appeals from magistrate courts, which means the rulings they make set the rhythm for how lower-court judges across Ada, Boise, Elmore, and Valley counties read the law.",
      "It is not, in other words, a ceremonial seat. The next judge will inherit a docket large enough that procedural shortcuts matter, and a reputation that — fairly or not — speaks for Idaho's bench every time it lands in the paper.",
      "Marcus is running because he has done the work. Hundreds of cases, dozens of trials, and a career of choosing the slower, more careful answer over the easier one. That's the temperament voters should look for.",
    ],
  },
  {
    slug: "nonpartisan-matters",
    title: "Why \"nonpartisan\" still matters in a judicial race.",
    date: "Feb 4, 2026",
    readTime: "4 min read",
    category: "Op-Ed",
    image: "https://picsum.photos/seed/news-nonpartisan-flag-davis/1600/900",
    excerpt:
      "Idaho's judicial elections are nonpartisan by design. That design exists for a reason — and it's worth defending in 2026.",
    body: [
      "When voters cast a ballot for a Fourth District judge, no party label appears next to a name. That's not an accident. It's a deliberate choice Idaho made long ago, and one most states have moved away from.",
      "The reason is simple: a judge's job is to apply the law as it is written, not to advance a platform. The minute partisan branding shows up on the bench, every ruling becomes a referendum on a team rather than a question of law.",
      "Marcus has chosen to run on the work — a record, qualifications, a temperament — rather than on any party's expectations. That isn't a strategy. It's the only honest way to run for this seat.",
      "Voters who care about confidence in Idaho's courts should look hard at any candidate who blurs that line.",
    ],
  },
  {
    slug: "rural-courts-need-attention",
    title: "Idaho's rural courts deserve more than an afterthought.",
    date: "Jan 22, 2026",
    readTime: "6 min read",
    category: "Policy",
    image: "https://picsum.photos/seed/news-rural-court-mccall/1600/900",
    excerpt:
      "Valley and Boise counties don't run on Ada County's clock. The next district judge needs to know the difference.",
    body: [
      "Drive an hour out of Boise and the texture of Idaho's justice system changes. Magistrate dockets are smaller but more personal. Travel is harder. Volunteer attorneys are scarce.",
      "These aren't abstract issues. They are the difference between a juvenile case resolved with a meaningful intervention and one that compounds for a decade.",
      "Marcus has spent months listening in McCall, Cascade, and Mountain Home — and the through-line is the same: rural Idahoans want a judge who shows up, listens, and respects how their counties actually work.",
      "On the bench, that means scheduling that accommodates distance, judgments written in plain language, and a willingness to hold motion hearings that don't always need to drag people to Boise.",
    ],
  },
  {
    slug: "first-month-on-trail",
    title: "Notes from the first month on the trail.",
    date: "Jan 8, 2026",
    readTime: "3 min read",
    category: "Field Report",
    image: "https://picsum.photos/seed/news-first-month-trail-davis/1600/900",
    excerpt:
      "Twelve coffees, three town halls, one snowstorm. What we learned in the first thirty days of Davis For Idaho.",
    body: [
      "The campaign opened the doors on December 9th. Thirty days later we've sat with voters in eight different communities, and the conversations are unusually similar in one way: people want quiet competence on the bench, not a personality.",
      "We came into this expecting a lot of questions about specific cases. Instead, almost every conversation has come back to temperament. Will the judge listen? Will the judge explain the ruling? Will the judge treat people the same on a Tuesday as they would on a Friday?",
      "That's exactly the kind of question that should drive a judicial race. We're here for it.",
    ],
  },
];

export function getNewsBySlug(slug) {
  return NEWS.find((n) => n.slug === slug);
}

export function getRelatedNews(slug, count = 3) {
  return NEWS.filter((n) => n.slug !== slug).slice(0, count);
}
