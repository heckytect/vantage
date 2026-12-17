// ============================================================
//  EDIT THIS FILE to publish news. index.html never needs changing.
//
//  TOPICS: key -> [label, color slot]. Five color slots exist (--s1 … --s5).
//  Each story:
//    id      short unique slug, used in the URL  (#/story/<id>)
//    topic   one of the TOPICS keys
//    date    "YYYY-MM-DD" — newest story becomes the front-page lead
//    title, dek (one-line summary), body (array of paragraphs)
//    chart   one of
//              { type: "line", unit: "%", x: [labels…], series: [{ name, values: […] }, …] }
//              { type: "bar",  unit: "%", rows: [[label, value], …] }
//              { type: "tally" }   — the live vote count from tally.js
//            unit "%" / "°C" get special formatting; anything else is printed after the number.
//    events  [{ date: "YYYY-MM-DD", text }] — these build the site-wide timeline
//    sources [[label, url], …] — optional, listed under the story
// ============================================================
const TOPICS = { politics: ["Politics", "--s1"] };
const M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const STORIES = [
  { id: "duterte-verdict", topic: "politics", date: "2026-12-17",
    title: "Senate convicts VP Sara Duterte, 15–4",
    dek: "Fifteen senator-judges found the Vice President guilty of unexplained wealth, one more than the 14 needed to convict. Four voted to acquit and one abstained.",
    chart: { type: "tally" },
    body: [
      "The Senate, sitting as an impeachment court, convicted Vice President Sara Duterte on December 17 under Article II of the articles of impeachment, which concerns unexplained wealth and her asset disclosures (SALNs). Presiding Officer Francis Escudero said a guilty verdict means removal from office and disqualification from holding public office.",
      "Voting began at roll call on the afternoon of December 17. Each senator-judge answered \"guilty\" or \"not guilty\" and could explain their vote.",
      "Four of the 24 senators are not counted in the voting base: Ronald dela Rosa, Jinggoy Estrada, Loren Legarda and Rodante Marcoleta. With 20 participating senator-judges, conviction needs 14 votes. Presiding Officer Francis Escudero said the constitutional two-thirds requirement itself is unchanged.",
      "The House impeached Duterte on May 11, 2026, with 257 votes. The trial opened in July. On December 9 the Supreme Court voted 9–5 that the number of votes needed to convict is a political question for the Senate to decide.",
    ],
    events: [
      { date: "2026-05-11", text: "House votes 257 to impeach the Vice President" },
      { date: "2026-07-06", text: "Senate trial opens; Escudero elected presiding officer" },
      { date: "2026-09-23", text: "Court lowers conviction threshold from 16 to 14 votes" },
      { date: "2026-12-09", text: "Supreme Court, 9–5, calls the threshold a political question" },
      { date: "2026-12-16", text: "Closing arguments" },
      { date: "2026-12-17", text: "Senator-judges vote on the verdict" },
      { date: "2026-12-17", text: "Senate convicts Duterte, 15–4, with one abstention" },
    ],
    sources: [
      ["GMA News: Senate reaches 14 votes to convict Sara Duterte", "https://www.gmanetwork.com/news/topstories/nation/1012946/senate-reaches-14-votes-to-convict-sara-duterte/story/"],
      ["The Manila Times: Sara Duterte convicted", "https://www.manilatimes.net/2026/12/17/news/sara-duterte-convicted/2493290"],
      ["Philstar: Sara Duterte convicted, removed from office", "https://www.philstar.com/headlines/2026/12/17/2577479/sara-duterte-convicted-removed-office-historic-impeachment-vote"],
      ["Rappler: How senator-judges voted", "https://www.rappler.com/philippines/how-senator-judges-voted-sara-duterte-impeachment-trial/"],
      ["Inquirer: live updates on the verdict", "https://www.inquirer.net/499206/live-updates-sara-duterte-impeachment-verdict-dec-17-2026/"],
      ["Philippine News Agency: Senate court sets 14-vote threshold", "https://www.pna.gov.ph/article/senate-court-sets-14-vote-threshold-to-convict-vp-sara"],
      ["GMA News: live updates on the verdict", "https://www.gmanetwork.com/news/topstories/nation/1012898/live-updates-sara-duterte-impeachment-trial-the-verdict-dec-17-2026/story/"],
      ["Rappler: impeachment vote set for December 17", "https://www.rappler.com/philippines/sara-duterte-impeachment-vote-tentatively-december-17-2026/"],
      ["Wikipedia: Impeachment trial of Sara Duterte", "https://en.wikipedia.org/wiki/Impeachment_trial_of_Sara_Duterte"],
    ] },
];
