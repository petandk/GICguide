// Static game data: upgrades (row-major = in-game 4x9 grid), guide builds, tips, reference tables.
// ===== DATA (row-major, exactly the in-game grid: 4 columns x 9 rows) =====
// c=base BM cost, a=[[SN,cost]] drops, bh=Journey needed, ur=[[SN,bh]] lowered, sn/bb=min Supernova/Big Bang, x=extra condition, perm=free after this SN, t=my guess priority 0-3
const U=[
{id:"fJunk",n:"Free Junk",ic:"🪨",e:"Keep Junk when upgrading",c:1,bh:1,perm:1,t:2},
{id:"keepPris",n:"Keep Prisoners",ic:"⛓️",e:"Keep Prisoners on Light Year reset",c:2,a:[[2,1]],bh:2,t:3},
{id:"fastCit",n:"Faster Citizens",ic:"👥",e:"-20s Citizen generation time",c:1,bh:2,ur:[[1,0]],t:1},
{id:"dmgHp",n:"x2 Damage & HP",ic:"⚔️",e:"Multiply Damage and HP by 100%",c:1,bh:5,ur:[[1,0]],t:2},
{id:"fPlasma",n:"Free Plasma",ic:"🔮",e:"Keep Plasma when upgrading",c:2,bh:2,perm:2,t:2},
{id:"keepLvl",n:"Keep Levels",ic:"⬆️",e:"Keep level & skill points on reset",c:1,bh:3,ur:[[1,0]],t:2},
{id:"areaSkip",n:"Area Skip",ic:"🚀",e:"20% chance to skip next area (zones 1-7)",c:1,bh:null,t:1},
{id:"jpe",n:"x2 Junk/Plasma/Exp",ic:"✨",e:"Multiply Junk, Plasma, Exp by 100%",c:2,a:[[3,1]],bh:6,t:2},
{id:"fCit",n:"Free Citizens",ic:"🏠",e:"Keep Citizens; auto-buys Citizen tabs",c:3,a:[[2,2],[3,1]],bh:3,perm:4,t:2},
{id:"quad",n:"Quad Prisoners",ic:"👾",e:"Gather all 4 races instead of 1",c:3,bh:4,t:3},
{id:"orbs",n:"Extra Orbs",ic:"🔵",e:"+1 orb per interval (+1 per SN)",c:1,bh:null,t:1},
{id:"pcg",n:"x2 Prisoners/Cit/Garbage",ic:"📈",e:"Multiply Prisoners, Citizens, Garbage",c:2,a:[[3,1]],bh:9,t:2},
{id:"fGarb",n:"Free Garbage",ic:"🗑️",e:"Keep Garbage when upgrading",c:2,a:[[2,1]],bh:8,ur:[[1,0]],perm:5,t:1},
{id:"fPris",n:"Free Prisoners",ic:"🔓",e:"Army conversion spends no Prisoners",c:1,bh:4,t:2},
{id:"skips",n:"9 Free Time Skips",ic:"⏳",e:"1 free Time Skip of each type per run",c:2,bh:5,t:1},
{id:"mmr",n:"x2 Meteorite/Minerals/Rad",ic:"☄️",e:"Multiply Meteorite, Minerals, Radiation",c:1,bh:10,ur:[[1,0]],t:1},
{id:"fEn",n:"Free Energy",ic:"🔋",e:"Keep Energy when upgrading",c:1,bh:10,perm:3,t:1},
{id:"autoMine",n:"Auto Mine Damage",ic:"⛏️",e:"Auto mine damage = pickaxe",c:1,bh:9,ur:[[1,0]],t:2},
{id:"hyperG",n:"Hyper Garbage",ic:"♻️",e:"Garbage min time 30s→10s, 250 armies for max",c:2,a:[[1,1]],bh:5,ur:[[1,0]],perm:5,t:3},
{id:"pass",n:"x2 BH Passives",ic:"🌀",e:"Doubles Black Hole passives",c:3,bh:10,sn:3,t:2},
{id:"fScrap",n:"Free Scrap",ic:"🔩",e:"Auto-gain Scrap upgrades",c:3,sn:4,x:"Reach Hell in SN4",perm:7,t:2},
{id:"safe",n:"Safe Mode",ic:"🛡️",e:"Mechs keep 75% power on Overclock",c:1,bh:11,t:1},
{id:"shields",n:"Decrease Enemy Shields",ic:"🧱",e:"Weaker enemy shields (grows with SN)",c:1,bh:10,t:2},
{id:"dust",n:"Double Cosmic Dust",ic:"🌌",e:"2x Cosmic Dust gain",c:3,sn:4,x:"Reach Hell in SN4",t:2},
{id:"fMini",n:"Free Minigames",ic:"🎮",e:"Minigame upgrades free",c:4,bh:25,sn:5,ur:[[6,20]],t:2},
{id:"rare",n:"Better Rarities",ic:"💎",e:"+30% item drop rarity",c:2,bh:8,sn:1,perm:6,t:1},
{id:"laser",n:"Electric Lasers",ic:"🔫",e:"Electric laser shots in all difficulties",c:1,bh:13,t:1},
{id:"quarkX",n:"x2 Quark Upgrades",ic:"⚛️",e:"Doubles Quark upgrade bonuses",c:7,bh:20,sn:5,bb:1,t:3},
{id:"fArmy",n:"Free Army",ic:"🪖",e:"Army upgrades consume no armies",c:10,bh:40,sn:6,t:2},
{id:"xArmy",n:"Extra Armies",ic:"🎖️",e:"Double army conversion and cap",c:4,bh:18,t:2},
{id:"skipPlay",n:"Better Skip Play",ic:"⏩",e:"+25% Skip Play score",c:5,bh:35,sn:6,t:1},
{id:"mech",n:"x2 Mechs #1-5",ic:"🤖",e:"Doubles Mechs #1-5 multipliers",c:5,bh:28,sn:6,t:2},
{id:"fDust",n:"Free Cosmic Dust",ic:"🌫️",e:"Dust upgrades consume no Dust",c:7,bh:45,sn:7,t:2},
{id:"cloud",n:"Cloud Size Decrease",ic:"☁️",e:"Slowing clouds 10% smaller",c:5,bh:60,sn:7,x:"Reach Terror",t:1},
{id:"boss",n:"Delay Boss Spawn",ic:"👹",e:"Boss spawns 500 waves later (Insane+)",c:3,x:"Complete Nightmare Universe",t:1},
{id:"hell",n:"x2 Time-in-Hell",ic:"🔥",e:"Doubles Time-in-Hell multipliers",c:8,bh:60,sn:7,t:2},
];
const BY=Object.fromEntries(U.map(u=>[u.id,u]));
// seen in the user's game: SN3, Journey 8 (screenshots) – costs, and unlock <=8 for three tiles
const SEED={};
for(const [id,c] of Object.entries({fCit:1,keepPris:1,fastCit:1,keepLvl:1,areaSkip:1,quad:3,orbs:1,fPris:1,skips:2,fGarb:1,dmgHp:1,jpe:1,pcg:1,mmr:1,autoMine:1,hyperG:1,safe:1,shields:1,rare:2,laser:1,fEn:1}))SEED[`${id}|c|0|3`]=c;
SEED["pcg|bh|0|3"]=8;SEED["safe|bh|0|3"]=8;SEED["shields|bh|0|3"]=8;SEED["laser|bh|0|3"]=8;
SEED["safe|bh|1|0"]=1; // Big Bang 1 preview: "Safe Mode available at BH #1"
const B={1:[["Only option",["fJunk"]]],2:[["Best",["keepPris"]]],3:[["Best",["keepPris","fJunk"]]],
4:[["Author's favourite",["keepPris","fJunk","keepLvl"]],["Top players: more prisoners",["quad","fJunk"]]],5:[["Best",["keepPris","quad"]]],6:[["Best",["keepPris","quad","fJunk"]]],
7:[["Active pusher",["keepPris","quad","fJunk","dmgHp"]],["Idle player",["keepPris","quad","fJunk","keepLvl"]],["Plasma instead",["keepPris","quad","fPlasma"]]],
8:[["Best",["keepPris","quad","fPlasma","dmgHp"]]],9:[["24h runs",["quad","pcg","fastCit","jpe","autoMine"]]],10:[["24h runs",["quad","pcg","fastCit","autoMine","shields","fPlasma"]]]};
const TIPS=[["Pre Black Hole",["Farm ≥90% of enemies at a stage you can hold; push next planet before prestige.","Light Year travel about every 3h."]],
["Journey 1–3",["3h Time Travels; play Meteorite minigame.","Skill points: Decrease Prisoner Pity → Base Stats → Drop Chance/Shield.","Don't spend >30% of prisoners on armies."]],
["Journey 4–8",["Still 3h runs; build armies if cost <30% of prisoners; farm Garbage.","Spend saved Light Years on permanent Damage/HP before each travel.","Colonise with armies, keep ≥1 army for Garbage; turn auto-move off ~Journey 6."]],
["Journey 9–10",["Start 24h runs: 3–4 short runs first, then a 24h run with ~750 armies (x20 time bonus).","Max Mech 2, push Mech 3; Antimatter +25% LY; Meteorite Auto Play."]],
["Journey 11+ (before Supernova)",["LY time bonus is linear: x1 per hour up to x24; under 6.5h is worse, over is better.","Overclock tokens unlock; no wiki build exists past Journey 11 – save your own builds."]],
["Supernova era",["Costs drop and many upgrades turn permanent (gold tiles).","Journey counter restarts every Supernova; Light Year goals are higher than the wiki table.","SN4 needs 20 Journeys; reach Hell for Essence, Free Scrap, Double Cosmic Dust."]],
["Heading to Big Bang",["Big Bang 1 needs Journey 46 + Nightmare Universe completed.","Before: spend potions/AM, quests give nothing useful after the point of BB."]],
["Big Bang era",["Safe Mode available at Journey 1; Area Skip improved in Insane+; Free Scrap perk also auto-buys Extra Mech / Mech #6 tabs.","Prices/unlocks unknown: fill the Costs form as you see them."]]];
const SNREQ=["13 + Hard Galaxy#1 SS#1 completed","16","18","20","23","27 + Hell Difficulty completed"];
const LY="2,750|4,875|7,378|15,728|51,406|150,572|420,000|1,000,000|2,847,407|9,059,116|37,929,552|175,618,168|840,337,722|1,995,514,138|3,554,942,746|27,129,140,527|81,238,251,638|243,349,362,749|1,460,096,176,494|4,380,288,529,482".split("|");
const ESS=[["x1.5 Light Years","3 – Hell in SN4"],["x3 Cosmic Dust","2"],["Reduce Corrosive Dust damage","2 – 10→15→25%"],["Disable Enemy Stun Shots","1"],["Base resources x10→x100→x500","1"],["Minigame resource gains","1 – from SN5"],["Decrease enemy Shields by 750","1"]];
const BBP={"You keep":["Homing shots","Permanent colonization during BH travels","Hell+ time (up to 20 days)","Achievements","Meteorite turrets","All 4 Radiation bars (free up to lvl 5)","Bought AM / Mech / Overclock token packs","20.00K Antimatter","Minigame counts, achievement skins"],
"You get":["Proximity laser + radius (up to 2x dmg)","Quarks (permanent upgrades)","FreeLY – keep Light Years when upgrading","2 Mech Tokens + bought restored","20 Overclock Tokens + bought restored","200k Antimatter, potions x50/x100","LY gained x2, Damage & HP x2, +25% Skip Play","Amethyst orbs; Mech Tokens buyable with AM"],
"Improved":["Free ship movement","Enemies spawn faster, 4x stronger","LY time bonus up to 48x in 24h","Insane & Terror universes after Nightmare","Skill at lvl 200; Minerals +9 slots","BM Free Scrap perk also autobuys Extra Mech & Mech #6 tabs","BH Journey milestones doubled, +1 passive","Mechs #1-4 not locked behind SN; new AM Upgrades tab","Safe Mode & Mech Overclocks at BH #1","Area Skip improved in Insane+"],
"Reset":["Quests","Mech/Overclock tokens & Mech upgrades","Antimatter, AM upgrades, potions","Overclock/AM meteorite caps","Supernova collapses, Black Hole Journey","Every other tab & its upgrades","All promotional codes"]};
