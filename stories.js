// ============================================================
//  EDIT THIS FILE to publish news. index.html never needs changing.
//
//  TOPICS: key -> [label, color slot]. Five color slots exist (--s1 … --s5).
//  Each story:
//    id      short unique slug, used in the URL  (#/story/<id>)
//    topic   one of the TOPICS keys
//    date    "YYYY-MM-DD" — newest story becomes the front-page lead
//    title, dek (one-line summary), body (array of paragraphs)
//    chart   either
//              { type: "line", unit: "%", x: [labels…], series: [{ name, values: […] }, …] }
//              { type: "bar",  unit: "%", rows: [[label, value], …] }
//            unit "%" / "°C" get special formatting; anything else is printed after the number.
//    events  [{ date: "YYYY-MM-DD", text }] — these build the site-wide timeline
// ============================================================
const TOPICS = { economy: ["Economy", "--s1"], housing: ["Housing", "--s2"], climate: ["Climate", "--s3"], transit: ["Transit", "--s4"], civic: ["Civic", "--s5"] };
const M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const STORIES = [
  { id: "inflation", topic: "economy", date: "2026-12-12",
    title: "Inflation cools for a fifth straight month",
    dek: "Headline prices are now rising at their slowest pace since 2021, though core inflation is proving stickier.",
    chart: { type: "line", unit: "%", x: M, series: [
      { name: "Headline", values: [4.1,4.0,3.8,3.9,3.6,3.5,3.4,3.2,3.0,2.8,2.7,2.5] },
      { name: "Core",     values: [3.9,3.9,3.8,3.8,3.7,3.6,3.6,3.5,3.4,3.3,3.3,3.2] } ] },
    body: ["Consumer prices rose 2.5% in the year to December, down from 4.1% in January. Energy and food drove most of the slowdown.",
           "Core inflation, which strips out those volatile items, has fallen far more slowly — a sign that services costs remain elevated."],
    events: [
      { date: "2026-03-18", text: "Central bank holds rates at 5.25%" },
      { date: "2026-06-17", text: "First rate cut in four years" },
      { date: "2026-09-16", text: "Second cut as headline inflation hits 3.0%" },
      { date: "2026-12-12", text: "December figures: 2.5% headline" } ] },

  { id: "rents", topic: "housing", date: "2026-11-28",
    title: "Rents outpace wages in every district",
    dek: "Median rent rose fastest on the waterfront, where new towers commanded record prices.",
    chart: { type: "bar", unit: "%", rows: [
      ["Waterfront", 11.2], ["Old Town", 8.7], ["Northgate", 7.9], ["Riverside", 6.4], ["Eastfield", 5.1], ["Wage growth", 3.8] ] },
    body: ["Annual rent growth ranged from 5.1% in Eastfield to 11.2% on the waterfront. Wages grew 3.8% over the same period.",
           "The council will vote in January on a proposal to cap annual increases on existing leases."],
    events: [
      { date: "2026-02-10", text: "Waterfront tower leasing opens" },
      { date: "2026-07-22", text: "Tenant union files rent-cap petition" },
      { date: "2026-11-28", text: "Annual rent survey published" } ] },

  { id: "heat", topic: "climate", date: "2026-09-03",
    title: "Hottest summer on the city's record",
    dek: "Average summer temperatures were 2.1°C above the 1991–2020 baseline.",
    chart: { type: "line", unit: "°C", x: ["2016","2017","2018","2019","2020","2021","2022","2023","2024","2025","2026"], series: [
      { name: "Anomaly", values: [0.6,0.4,0.9,0.8,1.1,0.9,1.4,1.6,1.5,1.7,2.1] } ] },
    body: ["The city recorded 31 days above 32°C this summer, more than double the long-run average.",
           "Emergency cooling centres opened on 14 days, a record."],
    events: [
      { date: "2026-06-29", text: "First heat advisory of the season" },
      { date: "2026-07-15", text: "All-time high of 39.4°C recorded" },
      { date: "2026-09-03", text: "Weather service confirms record summer" } ] },

  { id: "ridership", topic: "transit", date: "2026-10-20",
    title: "Transit ridership finally returns to 2019 levels",
    dek: "Weekday trips passed their pre-pandemic mark in October, helped by the new crosstown line.",
    chart: { type: "line", unit: "k trips", x: ["2019","2020","2021","2022","2023","2024","2025","2026"], series: [
      { name: "Avg weekday trips", values: [412,188,241,298,336,361,389,418] } ] },
    body: ["Average weekday trips reached 418,000, edging past the 2019 average of 412,000.",
           "The crosstown line, which opened in April, now carries about 22,000 riders a day."],
    events: [
      { date: "2026-04-06", text: "Crosstown line opens" },
      { date: "2026-08-01", text: "Fare capping launches" },
      { date: "2026-10-20", text: "Ridership passes 2019 mark" } ] },

  { id: "turnout", topic: "civic", date: "2026-11-05",
    title: "Young voters drove a jump in turnout",
    dek: "Turnout among 18–29 year-olds rose 9 points from the last municipal election.",
    chart: { type: "bar", unit: "%", rows: [ ["18–29", 41], ["30–44", 52], ["45–64", 63], ["65+", 71] ] },
    body: ["Overall turnout was 56%, up from 49% four years ago.",
           "Same-day registration, introduced this year, accounted for roughly 12,000 ballots."],
    events: [
      { date: "2026-05-14", text: "Same-day registration approved" },
      { date: "2026-11-03", text: "Election day" },
      { date: "2026-11-05", text: "Turnout figures certified" } ] },
];
