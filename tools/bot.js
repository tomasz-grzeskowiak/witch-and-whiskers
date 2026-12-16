// Plays many games without drawing anything, to check the balance.
//   node tools/bot.js [cat] [seed] [style] [players]
//   cat: hunter, thief, lazy or "" for a mix; style: charm, hex or "" for random picks
//   DAILY=1 node tools/bot.js  plays one Daily Cellar per player instead (no upgrades, one attempt)
// One player keeps dying and buying upgrades until the first win.
const PLAYERS=+process.argv[5]||150;
const E=require("../src/engine.js");let s=+process.argv[3]||1;const R=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function move(G){const p=G.p,adj=E.DIRS.filter(([a,c])=>E.foeAt(G,p.x+a,p.y+c)&&!E.foeAt(G,p.x+a,p.y+c).ally);
 const bad=(x,y)=>G.marks.some(m=>m.x===x&&m.y===y);
 if(G.hp<=Math.max(4,G.max*.35)&&E.canCast(G,'pot')&&!bad(p.x,p.y))return'pot';
 if(bad(p.x,p.y)){const o=E.DIRS.filter(([a,c])=>!E.solid(G,p.x+a,p.y+c)&&!E.foeAt(G,p.x+a,p.y+c)&&!bad(p.x+a,p.y+c));if(o.length)return o[0];if(E.canCast(G,'swap')&&!bad(G.cat.x,G.cat.y))return'swap';}
 if(E.canCast(G,'item')&&(G.active!=='watch'||G.hp<=3)&&(adj.length||G.active==='cocoa'&&G.hp<G.max-3))return'item';if(E.canCast(G,'fire'))return'fire';if(E.canCast(G,'nip'))return'nip';if(G.boons.trade&&E.canCast(G,'swap')&&adj.length)return'swap';if(G.boons.safe&&E.canCast(G,'swap')&&adj.length&&!G.shield)return'swap';
 if(adj.length)return adj.sort((a,c)=>E.foeAt(G,p.x+a[0],p.y+a[1]).hp-E.foeAt(G,p.x+c[0],p.y+c[1]).hp)[0];
 let t=null;const d0=E.field(G,p.x,p.y,true);const it=G.items.filter(o=>d0[o.y][o.x]<99&&!(o.k==='trinket'&&(E.USE[o.t]?G.active:G.passive))).sort((a,c)=>d0[a.y][a.x]-d0[c.y][c.x])[0];
 const f=G.foes.filter(e=>!e.down&&!e.ally).sort((a,c)=>d0[a.y][a.x]-d0[c.y][c.x])[0];
 if(f&&d0[f.y][f.x]===2&&!E.FOES[f.k].still&&R()<.7)return'wait';
 t=(G.boss&&f)?f:(f&&G.hp>G.max*.6&&!f.asleep)?f:it||G.stairs;
 const d=E.field(G,t.x,t.y,true);const o=E.DIRS.filter(([a,c])=>!E.solid(G,p.x+a,p.y+c)&&!E.water(G,p.x+a,p.y+c)&&!bad(p.x+a,p.y+c)).sort((a,c)=>d[p.y+a[1]][p.x+a[0]]-d[p.y+c[1]][p.x+c[0]]);
 return o[0]||'wait';}
if(process.env.DAILY){const fl=[],T=[];let w=0;
 for(let i=0;i<PLAYERS;i++){const m=E.newMeta();let G=E.newRun(m,R,'2026-01-'+(i+1));let n=0;
  while(n++<1500){if(G.state==='play'){if(!E.act(G,move(G)))E.act(G,'wait')}else if(G.state==='find'||G.state==='diary')E.goOn(G,R()<.5);else if(G.state==='memory')G.state='play';
   else if(G.state==='boon'){const o=E.offer(G);E.takeBoon(G,o[Math.floor(R()*o.length)]);if(G.floor%2===0){E.meet(G);const q=G.event.o.map((x,i)=>i).filter(i=>E.canTake(G,G.event.o[i]));if(q.length&&G.event.k!=='merchant'&&R()<.7)E.settle(G,q[Math.floor(R()*q.length)]);}E.descend(G)}else break;G.ev=[]}
  fl.push(G.state==='win'?10:G.floor);T.push(G.turn);if(G.state==='win')w++}
 const q=(a,p)=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length*p)];
 console.log(`daily cellars: ${PLAYERS}, caught Grimble: ${w}`);console.log('floor reached (25% / half / 75%, 10 = won):',q(fl,.25),'/',q(fl,.5),'/',q(fl,.75));console.log('turns, median:',q(T,.5));process.exit(0)}
const first=[],wd=[],deathF={},turns=[];let stuck=0;const ROLE=process.argv[2]||'',STYLE=process.argv[4]||'';const ends={};const bonds=[];const killers={};const bossT={};
for(let i=0;i<PLAYERS;i++){const m=E.newMeta();let won=0;
 for(let r=0;r<40&&!won;r++){m.cat=ROLE||E.ROLES[r%3];let G=E.newRun(m,R);for(let k=0;k<(m.perks.memory||0);k++)E.takeBoon(G,E.offer(G)[0]);let n=0,fl=0,t0=0;
  while(n++<1500){if(G.floor!==fl){if([3,5,7].includes(fl))(bossT[fl]=bossT[fl]||[]).push(G.turn-t0);fl=G.floor;t0=G.turn}if(G.state==='play'){if(!E.act(G,move(G)))E.act(G,'wait');if(G.hp>G.max||isNaN(G.hp))throw'hp';}
   else if(G.state==='find'||G.state==='diary')E.goOn(G,R()<.5);else if(G.state==='memory')G.state='play';
   else if(G.state==='boon'){const o=E.offer(G);const w=STYLE==='charm'?o.filter(k=>E.CHARMS.includes(k)):STYLE==='hex'?o.filter(k=>E.HEXES.includes(k)):[];const z=w.length?w:o;E.takeBoon(G,z[Math.floor(R()*z.length)]);if(G.floor%2===0){E.meet(G);const q=G.event.o.map((x,i)=>i).filter(i=>E.canTake(G,G.event.o[i]));if(q.length&&G.event.k!=='merchant'&&R()<.7)E.settle(G,q[Math.floor(R()*q.length)]);}E.descend(G);if(R()<.2&&G.state==='play'){const c=JSON.parse(JSON.stringify(E.pack(G)));G=E.unpack(m,c,R)}}
   else break;G.ev=[];}
  if(n>=1500)stuck++;turns.push(G.turn);if(r===0)first.push(G.floor);
  if(G.state==='win')(bossT[9]=bossT[9]||[]).push(G.turn-t0);
  if(G.state==='win'){won=1;const z=E.ending(G);ends[z]=(ends[z]||0)+1}else{deathF[G.floor]=(deathF[G.floor]||0)+1;}
  for(let g=1;g;){g=0;for(const k of Object.keys(E.PERKS).sort(()=>R()-.5))if(E.buy(m,k))g=1;}
 }bonds.push(m.bond);wd.push(won?m.deaths:99);}
const q=(a,p)=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length*p)];
const won=wd.filter(n=>n<99).length;
console.log(`players: ${PLAYERS}, won within 40 attempts: ${won}`);
console.log('deaths before the first win (10% / half / 90% of players):',q(wd,.1),'/',q(wd,.5),'/',q(wd,.9));
console.log('floor reached in the first attempt (25% / half / 75%):',q(first,.25),'/',q(first,.5),'/',q(first,.75));
console.log('turns per attempt, median:',q(turns,.5),' attempts that never ended:',stuck);
console.log('deaths by floor:',JSON.stringify(deathF));
console.log('endings:',JSON.stringify(ends));
console.log('turns on a boss floor that was won, median per floor:',JSON.stringify(Object.fromEntries(Object.entries(bossT).map(([k,a])=>[k,q(a,.5)]))));
