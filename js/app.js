// App logic: state, cost/unlock resolution, plan, rendering, events, saving.
// ===== STATE =====
const KEY="gic-bm-planner-v3";
const defS=()=>({bb:0,sn:0,bh:1,bonus:0,own:[],ov:{},extra:{},mine:{},hide:false,ly:""});
let S=Object.assign(defS(),JSON.parse(localStorage.getItem(KEY)||"{}"));
{const h=new URLSearchParams(location.hash.slice(1));for(const k of["bb","sn","bh","bonus"])if(h.has(k))S[k]=+h.get(k)}
const $=id=>document.getElementById(id);
// ===== RESOLUTION =====
const kk=(id,f,bb,s)=>`${id}|${f}|${bb}|${s}`;
function rule(u,f,sn){if(f==="c"){let c=u.c;for(const[s,v]of(u.a||[]))if(sn>=s)c=v;return c}let b=u.bh??null;for(const[s,h]of(u.ur||[]))if(sn>=s)b=h;return b}
function val(u,f,bb,sn){
 const ex=kk(u.id,f,bb,sn);if(S.ov[ex]!==undefined)return{v:S.ov[ex],s:"mine"};
 if(f==="bh"){for(let s=sn;s>=0;s--){const k=kk(u.id,f,bb,s);if(S.ov[k]!==undefined)return{v:S.ov[k],s:s===sn?"mine":"mine"};if(SEED[k]!==undefined)return{v:SEED[k],s:"player",n:SEEDN[k]}}}
 else if(SEED[ex]!==undefined)return{v:SEED[ex],s:"player",n:SEEDN[ex]};
 return{v:rule(u,f,sn),s:bb>0?"guess":"wiki"};}
const isPerm=u=>!!u.perm&&S.sn>=u.perm;
const costOf=u=>isPerm(u)?0:val(u,"c",S.bb,S.sn).v;
function lockReason(u){
 if(isPerm(u))return null;
 if(S.sn<(u.sn||0))return`Reach Supernova Collapse #${u.sn}`;
 if(S.bb<(u.bb||0))return`Needs Big Bang #${u.bb}`;
 const b=val(u,"bh",S.bb,S.sn).v;if(b!==null&&S.bh<b)return`${b-S.bh} more Black Hole Travel${b-S.bh>1?"s":""} (Journey ${b})`;
 if(u.x&&!S.extra[u.id])return u.x+" (tick when done)";return null}
const unlocked=u=>!lockReason(u);
const isOwned=u=>isPerm(u)||S.own.includes(u.id);
const budget=()=>S.bh+S.bonus;
const spent=()=>S.own.map(i=>BY[i]).filter(u=>u&&!isPerm(u)).reduce((a,u)=>a+costOf(u),0);
function plan(){
 for(let b=S.bh;b>=1;b--){const m=S.mine[`${S.bb}|${S.sn}|${b}`];if(m)return{ids:m,src:b===S.bh?"your build":`your build (Journey ${b})`}}
 if(!S.bb&&!S.sn&&B[S.bh])return{ids:B[S.bh][0][1],src:"wiki guide: "+B[S.bh][0][0]};
 const ids=U.filter(u=>!isPerm(u)&&unlocked(u)).sort((a,b)=>b.t-a.t||costOf(a)-costOf(b)).map(u=>u.id);
 return{ids,src:"my guess (no build saved)"}}
function stage(){return S.bb?7:S.sn>=6||S.bh>=40?6:S.sn?5:S.bh>=11?4:S.bh>=9?3:S.bh>=4?2:S.bh>=1?1:0}
function save(){localStorage.setItem(KEY,JSON.stringify(S));fileWrite()}
const REPO="petandk/GICguide";
const srcTitle=r=>r.s==="player"?`confirmed by ${r.n} player${r.n>1?"s":""}`:r.s==="mine"?"edited by you":r.s==="guess"?"unverified guess":"from the wiki";
const issueUrl=(title,body)=>`https://github.com/${REPO}/issues/new?labels=correction&title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
const corrLine=(id,f,bb,sn,v)=>`{id:"${id}",f:"${f}",bb:${bb},sn:${sn},v:${v},n:1},`;
const myCorrections=()=>Object.entries(S.ov).map(([k,v])=>{const[id,f,bb,sn]=k.split("|");return corrLine(id,f,+bb,+sn,v)});
const issueBody=lines=>"Where I saw it (game version / what the shop showed):\n\n```js\n"+lines.join("\n")+"\n```\n";
// ===== RENDER =====
function render(){
 for(const k of["bb","sn","bh","bonus"])$(k).value=S[k];$("hide").checked=S.hide;$("bmv").textContent=budget();$("jt").textContent="BLACK HOLE JOURNEY #"+S.bh;$("jsub").textContent="Supernova "+S.sn+" · Big Bang "+S.bb+" · "+budget()+" Black Matter";
 const P=plan(),inPlan=new Map(P.ids.map((id,i)=>[id,i+1]));
 let nextId=null;for(const id of P.ids){const u=BY[id];if(u&&!isOwned(u)&&unlocked(u)){nextId=id;break}}
 const left=budget()-spent();
 $("grid").innerHTML=U.map((u,ix)=>{
  const lr=lockReason(u),own=S.own.includes(u.id),pm=isPerm(u),cv=val(u,"c",S.bb,S.sn);
  if(lr&&S.hide)return`<div></div>`;
  const cls=["tile",pm?"perm":own?"owned":"",lr?"locked":"",inPlan.has(u.id)&&!own&&!pm?"inplan":"",u.id===nextId?"next":"",u.id===nextId&&costOf(u)>left?"cant":""].join(" ");
  return`<div class="${cls}" data-id="${u.id}" data-cat="${"rggm"[ix%4]}">${u.id===nextId?`<span class="nx">${costOf(u)>left?"NEED "+(costOf(u)-left)+" MORE BM":"▶ BUY NEXT"}</span>`:""}${inPlan.has(u.id)?`<span class="ord">${inPlan.get(u.id)}</span>`:""}
  <div class="ic">${lr?"🔒":u.ic}</div><div class="tx"><b>${u.n}</b><span class="e">${lr?lr:pm?"Permanent – free":u.e}</span>${u.x&&!lr||u.x&&lr&&S.sn>=(u.sn||0)?`<label class="e" style="flex-direction:row;gap:4px"><input type="checkbox" data-x="${u.id}" ${S.extra[u.id]?"checked":""}>${u.x}</label>`:""}</div>
  <div class="cost ${pm?"mine":cv.s}" title="${srcTitle(cv)}">${pm?"0":cv.v}</div><button class="ed" data-ed="${u.id}" title="edit cost/unlock">✎</button></div>`}).join("");
 // next box
 const nu=BY[nextId];$("nextBox").innerHTML=nu?`<div class="nextcard" data-next="${nu.id}" title="Click to mark as bought"><div style="font-size:18px">${nu.ic} <b>${nu.n}</b></div><div class="mut">${nu.e}</div><div style="margin-top:6px">Cost <b style="color:var(--gold)">${costOf(nu)} BM</b> · you have <b>${left}</b> free${costOf(nu)>left?` <span style="color:var(--bad)">– not enough</span>`:""}</div><div class="nexthint">✔ Click this card to mark it as bought</div></div>`:`<div class="mut">${P.ids.length?"Plan complete (or nothing unlocked yet).":"No plan yet – tick upgrades and save as your build."}</div>`;
 // plan list
 let run=0;$("plan").innerHTML=P.ids.map(id=>{const u=BY[id];if(!u)return"";const own=isOwned(u),lr=lockReason(u),c=costOf(u);if(!own&&!lr)run+=c;else if(own&&!isPerm(u))run+=c;
  const cl=own?"done":lr?"lock":run>budget()?"over":"";return`<li class="${cl}">${u.ic} ${u.n} <span class="mut">${isPerm(u)?"free":c+" BM"}${lr?" · locked":""}${!own&&!lr&&run>budget()?" · over budget":""}</span></li>`}).join("")||"<li class='mut'>empty</li>";
 $("planSrc").textContent=P.src;const sp=spent();$("bar").style.width=Math.min(100,budget()?sp/budget()*100:0)+"%";$("bar").className=sp>budget()?"over":"";
 $("budget").textContent=`Bought ${sp} of ${budget()} BM · ${budget()-sp} left${sp>budget()?" (OVER BUDGET)":""}`;
 const st=TIPS[stage()];$("tips").innerHTML=`<b>${st[0]}</b><ul class="mut" style="margin-top:6px">${st[1].map(t=>`<li>${t}</li>`).join("")}</ul>`;
 const sr=SNREQ[S.sn];$("goals").innerHTML=`<div>Supernova #${S.sn+1}: <b>${sr||"?"}</b> Black Holes ${S.sn<6?`<span class="mut">(you're at ${S.bh})</span>`:""}</div>
  <div style="margin-top:6px">Light Years for this Journey: <input type="text" id="ly" style="width:120px" placeholder="from game" value="${S.ly||""}"> <span class="mut">${!S.sn&&!S.bb&&LY[S.bh-1]?"wiki: "+LY[S.bh-1]:"wiki table is for SN0 only"}</span></div>`;
 $("ly").onchange=e=>{S.ly=e.target.value;save()};
 renderCosts();renderBuilds();renderRef();
}
function renderCosts(){
 const bb=+$("cbb").value||0;const cm=$("csn").value;const cols=cm==="all"?[...Array(8).keys()]:cm==="cur"?[S.sn]:[+cm];
 const rel=u=>$("callrows").checked||unlocked(u)||plan().ids.includes(u.id)||(u.sn||0)<=S.sn+1;
 const cell=(u,f,sn)=>{const r=val(u,f,bb,sn);return`<input type="number" min="0" class="${r.s}" data-c="${u.id}|${f}|${bb}|${sn}" value="${r.v??""}" placeholder="${f==="bh"?"?":""}" title="${srcTitle(r)}">`};
 $("ctab").innerHTML=`<tr><th>Upgrade</th>${cols.map(s=>`<th>SN ${s}</th>`).join("")}</tr>`+U.filter(rel).map(u=>`<tr><td>${u.ic} ${u.n}${u.perm?`<div class="mut">free from SN${u.perm}</div>`:""}</td>${cols.map(s=>`<td><div class="cell ${s===S.sn&&bb===S.bb?"cur":""}">${cell(u,"c",s)}<span class="mut">BM</span>${cell(u,"bh",s)}<span class="mut">J</span></div></td>`).join("")}</tr>`).join("");
}
function renderBuilds(){
 const m=Object.entries(S.mine);$("mine").innerHTML=m.length?m.map(([k,ids])=>{const[b,s,j]=k.split("|");return`<div class="row" style="margin-bottom:6px"><b>BB${b} · SN${s} · Journey ${j}</b> <span class="mut">${ids.map(i=>BY[i]?.n).join(" → ")}</span> <button data-del="${k}">delete</button></div>`}).join(""):`<div class="mut">Nothing saved yet. On the Shop tab tick what you bought (in order) and press "Save as my build".</div>`;
 $("guide").innerHTML=Object.entries(B).map(([j,opts])=>opts.map((o,i)=>`<div class="row" style="margin-bottom:4px"><b>Journey ${j}</b> <span class="pill">${o[0]}</span> <span class="mut">${o[1].map(x=>BY[x].n).join(" → ")} (${o[1].reduce((a,x)=>a+BY[x].c,0)} BM base)</span> <button data-g="${j}|${i}">copy to my builds (SN0)</button></div>`).join("")).join("");
}
function renderRef(){
 $("ref").innerHTML=`<h2>Supernova requirements (Journeys needed)</h2><table>${SNREQ.map((r,i)=>`<tr><td>SN ${i+1}</td><td>${r}</td></tr>`).join("")}</table>
 <h2 style="margin-top:14px">Supernova Essence perks (unlock SN4 at Hell)</h2><table>${ESS.map(e=>`<tr><td>${e[0]}</td><td>${e[1]}</td></tr>`).join("")}</table>
 <h2 style="margin-top:14px">Big Bang 1 preview (read from your game; requires Journey 46 + Nightmare Universe)</h2><div class="row" style="align-items:start">${Object.entries(BBP).map(([k,v])=>`<div style="flex:1;min-width:250px"><b>${k}</b><ul class="mut">${v.map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>
 <details><summary>Light Years per Journey, wiki table (valid in SN0 only; your SN3 game shows higher numbers)</summary><table>${LY.map((v,i)=>`<tr><td>Journey ${i+1}</td><td>${v}</td></tr>`).join("")}</table></details>`}
// ===== TRAVEL TO NEXT BLACK HOLE (keep all / keep some / start fresh) =====
const withBh=(b,fn)=>{const o=S.bh;S.bh=b;try{return fn()}finally{S.bh=o}};
let TV=null;
function travelInfo(){const nb=S.bh+1;return withBh(nb,()=>{const P=plan();
 const target=P.ids.filter(id=>{const u=BY[id];return u&&!isPerm(u)&&unlocked(u)});
 const owned=S.own.filter(id=>BY[id]&&!isPerm(BY[id]));
 return{nb,src:P.src,target,owned,budget:nb+S.bonus}})}
function travelKept(){const m=document.querySelector('#tdlg input[name=tm]:checked').value;
 if(m==="all")return TV.owned.slice();if(m==="none")return[];
 return[...document.querySelectorAll("#tdlg [data-keep]")].filter(x=>x.checked).map(x=>x.dataset.keep)}
function travelSummary(){const K=travelKept();
 const r=withBh(TV.nb,()=>{let sp=K.reduce((s,id)=>s+costOf(BY[id]),0);const add=[];
  for(const id of TV.target){if(K.includes(id))continue;const c=costOf(BY[id]);if(sp+c<=TV.budget){add.push(id);sp+=c}}
  return{keptCost:K.reduce((s,id)=>s+costOf(BY[id]),0),add,free:TV.budget-sp}});
 const nm=id=>BY[id].ic+" "+BY[id].n;const dropped=TV.owned.filter(i=>!K.includes(i));
 $("tsum").innerHTML=`<p><b>Kept:</b> ${K.length?K.map(nm).join(", "):"nothing"} <span class="mut">(${r.keptCost} BM)</span></p>
  <p><b>Dropped / refunded:</b> ${dropped.length?dropped.map(nm).join(", "):"nothing"}</p>
  <p><b>Then buy, in this order:</b> ${r.add.length?r.add.map(id=>nm(id)+" ("+costOf(BY[id])+" BM)").join(" → "):"nothing more fits"}</p>
  <p class="mut">Black Matter after travelling: ${TV.budget} · left over after these: ${r.free}</p>`;
 $("tkeep").style.opacity=document.querySelector('#tdlg input[name=tm]:checked').value==="some"?1:.4}
function openTravel(){TV=travelInfo();
 const keepIn=TV.owned.filter(i=>TV.target.includes(i)),drop=TV.owned.filter(i=>!TV.target.includes(i));
 const nm=id=>`<b>${BY[id].ic} ${BY[id].n}</b>`,list=ids=>ids.map(nm).join(", ");
 let rec,mode;
 if(!TV.owned.length){rec="You have nothing bought, so there is nothing to keep. Just buy the plan.";mode="none"}
 else if(!drop.length){rec=`Everything you own is also in the plan for the next Journey, so keep all of it: ${list(TV.owned)}.`;mode="all"}
 else if(!keepIn.length){rec=`None of what you own (${list(TV.owned)}) is in the plan for the next Journey, so start fresh.`;mode="none"}
 else{rec=`Keep only ${list(keepIn)}, and drop ${list(drop)} because the next plan doesn't use ${drop.length>1?"them":"it"}.`;mode="some"}
 $("tt").textContent=`Travel to Journey ${TV.nb}`;
 $("tb").innerHTML=`<p class="mut">Black Matter ${budget()} → ${TV.budget}. Plan used: ${TV.src}.</p><p><b>Suggestion:</b> ${rec}</p>
  <label class="rad"><input type="radio" name="tm" value="all" ${mode==="all"?"checked":""}> Keep all my upgrades</label>
  <label class="rad"><input type="radio" name="tm" value="some" ${mode==="some"?"checked":""}> Keep only some</label>
  <div id="tkeep" style="margin:2px 0 4px 24px">${TV.owned.length?TV.owned.map(id=>`<label class="rad"><input type="checkbox" data-keep="${id}" ${TV.target.includes(id)?"checked":""}> ${BY[id].ic} ${BY[id].n}${TV.target.includes(id)?"":' <span class="mut">(not in next plan)</span>'}</label>`).join(""):'<span class="mut">nothing owned</span>'}</div>
  <label class="rad"><input type="radio" name="tm" value="none" ${mode==="none"?"checked":""}> Start fresh (clear everything and re-buy the plan)</label>
  <div id="tsum" style="margin-top:8px"></div>`;
 $("tb").querySelectorAll("input").forEach(e=>e.onchange=travelSummary);travelSummary();$("tdlg").showModal()}
function confirmTravel(){const K=travelKept();S.own=S.own.filter(id=>K.includes(id));S.bh=TV.nb;save();render()}
// ===== EVENTS =====
$("nextBox").onclick=e=>{const c=e.target.closest("[data-next]");if(!c)return;const u=BY[c.dataset.next];if(!u||isOwned(u)||lockReason(u))return;S.own.push(u.id);save();render()};
$("grid").onclick=e=>{
 const x=e.target.closest("[data-x]");if(x){S.extra[x.dataset.x]=x.checked;save();render();return}
 const ed=e.target.closest("[data-ed]");if(ed){edit(ed.dataset.ed);return}
 const t=e.target.closest(".tile");if(!t)return;const u=BY[t.dataset.id];if(isPerm(u)||lockReason(u))return;
 const i=S.own.indexOf(u.id);i>=0?S.own.splice(i,1):S.own.push(u.id);save();render()};
for(const k of["bb","sn","bh","bonus"])$(k).onchange=e=>{S[k]=Math.max(k==="bh"?1:0,+e.target.value||0);if(k==="bb")$("cbb").value=S.bb;save();render()};
$("hide").onchange=e=>{S.hide=e.target.checked;save();render()};
$("tabs").onclick=e=>{const t=e.target.dataset.t;if(!t)return;document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id==="v-"+t));document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on",b===e.target))};
$("apply").onclick=()=>{S.own=[];let sp=0;for(const id of plan().ids){const u=BY[id];if(!u||isPerm(u)||lockReason(u))continue;const c=costOf(u);if(sp+c<=budget()){S.own.push(id);sp+=c}}save();render()};
$("clear").onclick=()=>{S.own=[];save();render()};
$("nextJ").onclick=openTravel;
$("tgo").onclick=e=>{e.preventDefault();confirmTravel();$("tdlg").close()};
$("saveMine").onclick=()=>{if(!S.own.length){alert("Tick what you bought first (in order).");return}S.mine[`${S.bb}|${S.sn}|${S.bh}`]=[...S.own];save();render()};
$("cbb").innerHTML=[0,1,2,3].map(i=>`<option>${i}</option>`).join("");$("cbb").onchange=renderCosts;$("csn").innerHTML='<option value="cur">current SN</option><option value="all">all SN (wide)</option>'+[0,1,2,3,4,5,6,7].map(i=>`<option value="${i}">SN ${i}</option>`).join("");$("cbb").value=S.bb;$("csn").value=innerWidth<1100?"cur":"all";$("csn").onchange=renderCosts;$("callrows").onchange=renderCosts;
$("ctab").onchange=e=>{const d=e.target.dataset.c;if(!d)return;const[id,f,bb,sn]=d.split("|"),k=kk(id,f,+bb,+sn);if(e.target.value==="")delete S.ov[k];else S.ov[k]=+e.target.value;save();render()};
document.addEventListener("click",e=>{const d=e.target.dataset;if(d.del){delete S.mine[d.del];save();render()}if(d.g){const[j,i]=d.g.split("|");S.mine[`0|0|${j}`]=[...B[j][i][1]];save();render()}});
function edit(id){const u=BY[id],c=val(u,"c",S.bb,S.sn),b=val(u,"bh",S.bb,S.sn);$("dt").textContent=`${u.ic} ${u.n}`;
 $("db").innerHTML=`<p class="mut">Values for Big Bang ${S.bb}, Supernova ${S.sn}. Copy what your game shows.</p><label>BM cost<input type="number" id="ec" value="${c.v}"></label><label style="margin-top:8px">Journey needed (blank = unknown)<input type="number" id="eb" value="${b.v??""}"></label><p style="margin:10px 0 0"><a id="eshare" target="_blank" rel="noopener">Share this value on GitHub</a><br><span class="mut">Opens a pre-filled issue so other players get the fix too.</span></p>`;
 const upd=()=>{const ls=[corrLine(id,"c",S.bb,S.sn,+$("ec").value)];if($("eb").value!=="")ls.push(corrLine(id,"bh",S.bb,S.sn,+$("eb").value));$("eshare").href=issueUrl(`Correction: ${u.n} (Big Bang ${S.bb}, Supernova ${S.sn})`,issueBody(ls))};$("ec").oninput=$("eb").oninput=upd;upd();
 $("dlg").dataset.id=id;$("dlg").showModal()}
$("dlg").onclose=()=>{const id=$("dlg").dataset.id,r=$("dlg").returnValue;if(r==="ok"){S.ov[kk(id,"c",S.bb,S.sn)]=+$("ec").value;const eb=$("eb").value;if(eb==="")delete S.ov[kk(id,"bh",S.bb,S.sn)];else S.ov[kk(id,"bh",S.bb,S.sn)]=+eb}
 else if(r==="reset"){delete S.ov[kk(id,"c",S.bb,S.sn)];delete S.ov[kk(id,"bh",S.bb,S.sn)]}else return;save();render()};
// ===== FILE / BACKUP =====
let fh=null,wt=null;
const idb=(m,k,v)=>new Promise((res,rej)=>{const o=indexedDB.open("gicdb",1);o.onupgradeneeded=()=>o.result.createObjectStore("k");o.onsuccess=()=>{const s=o.result.transaction("k",m==="get"?"readonly":"readwrite").objectStore("k");const r=m==="get"?s.get(k):s.put(v,k);r.onsuccess=()=>res(r.result);r.onerror=rej};o.onerror=rej});
const stat=t=>$("fstat").textContent=t;
async function fileWrite(){if(!fh)return;clearTimeout(wt);wt=setTimeout(async()=>{try{if(await fh.queryPermission({mode:"readwrite"})!=="granted")return;const w=await fh.createWritable();await w.write(JSON.stringify(S,null,1));await w.close();stat("Linked to "+fh.name+" – saved "+new Date().toLocaleTimeString())}catch(e){stat("File write failed: "+e.message)}},400)}
async function initFile(){if(!window.showSaveFilePicker){stat("Browser storage only. File API is off (Brave: brave://flags/#file-system-access-api). Use Download backup.");$("fSave").disabled=$("fOpen").disabled=true;return}
 stat("Browser storage only. Link a file for a real backup.");
 try{fh=await Promise.race([idb("get","fh"),new Promise((_,r)=>setTimeout(r,2000))])}catch{fh=null}if(fh){if(await fh.queryPermission({mode:"readwrite"})==="granted")stat("Linked to "+fh.name);else{stat("File "+fh.name+" is linked – click Reconnect to allow writing.");$("fRe").style.display=""}}else stat("Browser storage only. Link a file for a real backup.")}
$("fSave").onclick=async()=>{try{fh=await showSaveFilePicker({suggestedName:"gic-data.json",types:[{accept:{"application/json":[".json"]}}]});await idb("put","fh",fh);$("fRe").style.display="none";save()}catch{}};
$("fOpen").onclick=async()=>{try{[fh]=await showOpenFilePicker({types:[{accept:{"application/json":[".json"]}}]});await idb("put","fh",fh);S=Object.assign(defS(),JSON.parse(await(await fh.getFile()).text()));localStorage.setItem(KEY,JSON.stringify(S));stat("Opened "+fh.name);render()}catch{}};
$("fRe").onclick=async()=>{if(await fh.requestPermission({mode:"readwrite"})==="granted"){$("fRe").style.display="none";save()}};
$("exp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:"application/json"}));a.download="gic-data.json";a.click()};
$("exC").onclick=()=>{const ls=myCorrections();$("exCt").style.display="block";$("exCt").value=ls.length?ls.join("\n"):"// You have not edited any value yet.";const url=issueUrl("Corrections from my game",issueBody(ls.length?ls:["// (paste your lines here)"]));$("exCi").href=url.length>7000?issueUrl("Corrections from my game","Pasted from my clipboard (too long for the link):\n\n"):url;$("exCi").style.display=ls.length?"inline-block":"none";if(url.length>7000&&navigator.clipboard)navigator.clipboard.writeText(ls.join("\n")).catch(()=>{});$("exCc").style.display=ls.length?"inline-block":"none"};
$("exCc").onclick=()=>{$("exCt").select();navigator.clipboard?.writeText($("exCt").value)};
$("imp").onclick=()=>$("impf").click();$("impf").onchange=async e=>{try{S=Object.assign(defS(),JSON.parse(await e.target.files[0].text()));save();render()}catch{alert("Invalid file")}};
render();initFile();
