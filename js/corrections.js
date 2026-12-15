// Player-confirmed values, shared by everyone who opens the app.
// f: "c" = Black Matter cost, "bh" = Journey needed to unlock.  bb / sn = Big Bangs / Supernovas already done.
// v = the value the game showed.  n = how many players confirmed it.  note = optional.
// Add a line here (pull request) or use the in-app "Share this value" button, which opens a pre-filled GitHub issue.
// Unlock levels (f:"bh") carry forward to later Supernovas of the same Big Bang until a newer line replaces them.
const CORRECTIONS=[
 // --- seen in a real game: Big Bang 1, Supernova 3, Journey 8 (the costs printed on the tiles) ---
 {id:"fCit",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"keepPris",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"fastCit",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"keepLvl",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"areaSkip",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"quad",f:"c",bb:1,sn:3,v:3,n:1},
 {id:"orbs",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"fPris",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"skips",f:"c",bb:1,sn:3,v:2,n:1},
 {id:"fGarb",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"dmgHp",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"jpe",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"pcg",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"mmr",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"autoMine",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"hyperG",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"safe",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"shields",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"rare",f:"c",bb:1,sn:3,v:2,n:1},
 {id:"laser",f:"c",bb:1,sn:3,v:1,n:1},
 {id:"fEn",f:"c",bb:1,sn:3,v:1,n:1},
 // --- upgrades that were already unlocked at Journey 8 there (the wiki says a higher Journey; true value may be lower) ---
 {id:"pcg",f:"bh",bb:1,sn:3,v:8,n:1,note:"open at Journey 8"},
 {id:"shields",f:"bh",bb:1,sn:3,v:8,n:1,note:"open at Journey 8, true value may be lower"},
 {id:"laser",f:"bh",bb:1,sn:3,v:8,n:1,note:"open at Journey 8, true value may be lower"},
 // --- Big Bang 1 preview screen in the game: "Safe Mode available at BH #1" ---
 {id:"safe",f:"bh",bb:1,sn:0,v:1,n:1,note:"Big Bang 1 preview"},
];
const SEED={},SEEDN={};
for(const c of CORRECTIONS){const k=`${c.id}|${c.f}|${c.bb}|${c.sn}`;SEED[k]=c.v;SEEDN[k]=c.n||1}
