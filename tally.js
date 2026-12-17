// ============================================================
//  LIVE VOTE TALLY: edit this file as votes are cast, then commit and push.
//  Open pages re-check this file every 60 seconds, so readers see updates
//  without reloading.
//
//  For each senator-judge, set:
//    vote  "guilty" | "not guilty" | "abstain"   ("" = has not voted yet)
//    time  "HH:MM" (24h, Manila time) when the vote was cast; sets roll-call order
//
//  Conviction needs `needed` guilty votes out of the judges listed in `judges`.
// ============================================================
window.TALLY = {
  updated: "Dec 17, 4:15 pm",                 // e.g. "2026-12-17 11:05" — shown as "Last updated"
  needed: 14,
  judges: [
    { name: "Bam Aquino",           party: "KANP",        vote: "guilty", time: "13:31" },
    { name: "Alan Peter Cayetano",  party: "Independent", vote: "abstain", time: "13:50", note: "Voted \"mistrial\"; recorded as abstain" },
    { name: "Pia Cayetano",         party: "Nacionalista",vote: "guilty", time: "14:03" },
    { name: "JV Ejercito",          party: "NPC",         vote: "guilty", time: "14:03" },
    { name: "Francis Escudero",     party: "NPC",         vote: "guilty", time: "14:21", note: "Presiding officer" },
    { name: "Sherwin Gatchalian",   party: "NPC",         vote: "", time: "", note: "Senate President" },
    { name: "Bong Go",              party: "PDP",         vote: "not guilty", time: "14:32" },
    { name: "Risa Hontiveros",      party: "Akbayan",     vote: "guilty", time: "14:43" },
    { name: "Panfilo Lacson",       party: "Independent", vote: "guilty", time: "14:50" },
    { name: "Lito Lapid",           party: "NPC",         vote: "guilty", time: "15:01" },
    { name: "Imee Marcos",          party: "Nacionalista",vote: "not guilty", time: "15:20" },
    { name: "Robin Padilla",        party: "PDP",         vote: "not guilty", time: "15:32" },
    { name: "Kiko Pangilinan",      party: "Liberal",     vote: "guilty", time: "15:45" },
    { name: "Tito Sotto",           party: "NPC",         vote: "guilty", time: "15:57" },
    { name: "Erwin Tulfo",          party: "Lakas",       vote: "guilty", time: "16:05" },
    { name: "Raffy Tulfo",          party: "Independent", vote: "", time: "" },
    { name: "Joel Villanueva",      party: "Independent", vote: "", time: "" },
    { name: "Camille Villar",       party: "Nacionalista",vote: "", time: "" },
    { name: "Mark Villar",          party: "Nacionalista",vote: "", time: "" },
    { name: "Juan Miguel Zubiri",   party: "Independent", vote: "", time: "" },
  ],
  // Senators not counted in the voting base, and why.
  excluded: [
    { name: "Ronald dela Rosa",  party: "PDP",         reason: "Sought by authorities; whereabouts unknown" },
    { name: "Jinggoy Estrada",   party: "PMP",         reason: "Under detention and preventive suspension" },
    { name: "Loren Legarda",     party: "NPC",         reason: "On medical leave abroad" },
    { name: "Rodante Marcoleta", party: "Independent", reason: "Under detention and preventive suspension" },
  ],
};
