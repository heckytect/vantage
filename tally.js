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
  updated: "",                 // e.g. "2026-12-17 11:05" — shown as "Last updated"
  needed: 14,
  judges: [
    { name: "Bam Aquino",           party: "KANP",        vote: "", time: "" },
    { name: "Alan Peter Cayetano",  party: "Independent", vote: "", time: "" },
    { name: "Pia Cayetano",         party: "Nacionalista",vote: "", time: "" },
    { name: "JV Ejercito",          party: "NPC",         vote: "", time: "" },
    { name: "Francis Escudero",     party: "NPC",         vote: "", time: "", note: "Presiding officer" },
    { name: "Sherwin Gatchalian",   party: "NPC",         vote: "", time: "", note: "Senate President" },
    { name: "Bong Go",              party: "PDP",         vote: "", time: "" },
    { name: "Risa Hontiveros",      party: "Akbayan",     vote: "", time: "" },
    { name: "Panfilo Lacson",       party: "Independent", vote: "", time: "" },
    { name: "Lito Lapid",           party: "NPC",         vote: "", time: "" },
    { name: "Imee Marcos",          party: "Nacionalista",vote: "", time: "" },
    { name: "Robin Padilla",        party: "PDP",         vote: "", time: "" },
    { name: "Kiko Pangilinan",      party: "Liberal",     vote: "", time: "" },
    { name: "Tito Sotto",           party: "NPC",         vote: "", time: "" },
    { name: "Erwin Tulfo",          party: "Lakas",       vote: "", time: "" },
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
