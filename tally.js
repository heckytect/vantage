// ============================================================
//  LIVE VOTE TALLY: edit this file as votes are cast, then commit and push.
//  Open pages re-check this file every 60 seconds, so readers see updates
//  without reloading.
//
//  For each senator-judge, set:
//    vote  "guilty" | "not guilty" | "abstain"   ("" = has not voted yet)
//    time  "HH:MM" (24h, Manila time) when the vote was cast; sets roll-call order
//    video (optional) link to a clip of the senator explaining/casting the vote
//
//  Conviction needs `needed` guilty votes out of the judges listed in `judges`.
// ============================================================
window.TALLY = {
  updated: "Dec 17, 5:20 pm",                 // e.g. "2026-12-17 11:05" — shown as "Last updated"
  needed: 14,
  judges: [
    { name: "Bam Aquino",           party: "KANP",        vote: "guilty", time: "13:31", video: "https://x.com/inquirerdotnet/status/2133438514788172259" },
    { name: "Alan Peter Cayetano",  party: "Independent", vote: "abstain", time: "13:50", note: "Voted \"mistrial\"; recorded as abstain", video: "https://x.com/inquirerdotnet/status/2133464902593544221" },
    { name: "Pia Cayetano",         party: "Nacionalista",vote: "guilty", time: "14:03", video: "https://x.com/inquirerdotnet/status/2133467537090457943" },
    { name: "JV Ejercito",          party: "NPC",         vote: "guilty", time: "14:03", video: "https://x.com/inquirerdotnet/status/2133447156166168802" },
    { name: "Francis Escudero",     party: "NPC",         vote: "guilty", time: "14:21", note: "Presiding officer", video: "https://x.com/inquirerdotnet/status/2133454924059136373" },
    { name: "Sherwin Gatchalian",   party: "NPC",         vote: "guilty", time: "", note: "Senate President · Voted last; time not reported" },
    { name: "Bong Go",              party: "PDP",         vote: "not guilty", time: "14:32", video: "https://x.com/inquirerdotnet/status/2133458606905557500" },
    { name: "Risa Hontiveros",      party: "Akbayan",     vote: "guilty", time: "14:43", video: "https://x.com/inquirerdotnet/status/2133460050689859699" },
    { name: "Panfilo Lacson",       party: "Independent", vote: "guilty", time: "14:50", video: "https://x.com/inquirerdotnet/status/2133462867550916670" },
    { name: "Lito Lapid",           party: "NPC",         vote: "guilty", time: "15:01", video: "https://x.com/inquirerdotnet/status/2133461180186575058" },
    { name: "Imee Marcos",          party: "Nacionalista",vote: "not guilty", time: "15:20", video: "https://x.com/inquirerdotnet/status/2133472334120145174" },
    { name: "Robin Padilla",        party: "PDP",         vote: "not guilty", time: "15:32", video: "https://x.com/inquirerdotnet/status/2133475768663752821" },
    { name: "Kiko Pangilinan",      party: "Liberal",     vote: "guilty", time: "15:45", video: "https://x.com/inquirerdotnet/status/2133480535548993806" },
    { name: "Tito Sotto",           party: "NPC",         vote: "guilty", time: "15:57", video: "https://x.com/inquirerdotnet/status/2133481686788931638" },
    { name: "Erwin Tulfo",          party: "Lakas",       vote: "guilty", time: "16:05", video: "https://x.com/inquirerdotnet/status/2133485287884128371" },
    { name: "Raffy Tulfo",          party: "Independent", vote: "guilty", time: "16:10" },
    { name: "Joel Villanueva",      party: "Independent", vote: "guilty", time: "16:34" },
    { name: "Camille Villar",       party: "Nacionalista",vote: "not guilty", time: "16:47" },
    { name: "Mark Villar",          party: "Nacionalista",vote: "guilty", time: "16:47", video: "https://x.com/inquirerdotnet/status/2133486625053364334" },
    { name: "Juan Miguel Zubiri",   party: "Independent", vote: "guilty", time: "16:59" },
  ],
  // Senators not counted in the voting base, and why.
  excluded: [
    { name: "Ronald dela Rosa",  party: "PDP",         reason: "Sought by authorities; whereabouts unknown" },
    { name: "Jinggoy Estrada",   party: "PMP",         reason: "Under detention and preventive suspension" },
    { name: "Loren Legarda",     party: "NPC",         reason: "On medical leave abroad" },
    { name: "Rodante Marcoleta", party: "Independent", reason: "Under detention and preventive suspension" },
  ],
};
