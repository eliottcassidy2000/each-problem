const notify=x=>console.log(typeof x==='string'?x:JSON.stringify(x));
// S191 dynamic normalized multi-gap replay. CLI first and exclusive last indices, default 6 27.
const ROOTMENUS=[];
// S189 partitioned search, exact finite gap menus.
// Base S186: https://github.com/eliottcassidy2000/each-problem/commit/2ee7d35b3d7f780e42fd8464af4fdcf49283e99e
// Completed checks: k10 all 2084 inventories / 41988 nodes; k12 r<=5 all 4283 inventories / 247536 nodes; zero hits/unresolved. r6 separate.
// Optional CLI args: k minR maxR.
// Independent optimized S186 replay (10 and 11 defects).
// Primary proof: https://github.com/eliottcassidy2000/each-problem/commit/54510d6ab98229d8f5462b12313ce3780f4f7244
// Counts: [{"k":10,"nodes":282229,"bound":260,"hits":0,"unresolved":0,"maxSpeed":173},{"k":11,"nodes":861092,"bound":292,"hits":0,"unresolved":0,"maxSpeed":195}]

const N=14,gcd=(a,b)=>b?gcd(b,a%b):a,E=[];for(let b=1;b<14;b++)for(let d=b+1;d<14;d++)if(b+d>=14&&gcd(b,d)==1)E.push([b,d]);
const inc=Array.from({length:14},()=>[]);for(let j=0;j<E.length;j++){let[b,d]=E[j];inc[b].push([d,j]);inc[d].push([b,j]);}
const bad=(m,b,d)=>d*m[d]+b*m[b]<14*m[b]*m[d];
const compare=(x,y)=>{let n=x[0]*y[1]-y[0]*x[1];if(!Number.isSafeInteger(n))throw Error("unsafe");return n};
function subtract(G,z){let out=[];for(let [l,h] of G){let lo=Math.ceil((14*z*l[0]-l[1])/(14*l[1])),hi=Math.floor((14*z*h[0]+h[1])/(14*h[1]));let a=l;for(let k=lo;k<=hi;k++){let b=[14*k-1,14*z],c=[14*k+1,14*z];if(compare(b,h)>=0)break;if(compare(b,a)>0)out.push([a,b]);if(compare(c,a)>0)a=c;if(compare(a,h)>=0)break;}if(compare(a,h)<0)out.push([a,h]);}return out;}
function gap(G){let L=[0,1],X=[[],[]];for(let [l,h]of G){let x=[h[0]*l[1]-l[0]*h[1],h[1]*l[1]],g=gcd(...x);x=x.map(t=>t/g);if(compare(x,L)>0){L=x;X=[l,h];}}return [L,X];}
function calc(k,minR=0,maxR=13,start=0,end=27){let stats={k,patterns:0,raw:0,unboundPatterns:0,rawUnbound:0,inventories:0,unboundInv:0,nodes:0,bound:0,hits:[],unresolved:[],free:{},unboundFree:{}};let idx=0;let F=0,seen=new Map();stats.hallReject=0;stats.branchReject=0;stats.inventoryDone=0;stats.memo=0;stats.deadMenu=0;stats.tested=0;stats.phaseReject=0;stats.maxR=0;stats.maxSpeed=0;
function complete(m,W,r,G,banned=new Set()){stats.nodes++;stats.maxR=Math.max(stats.maxR,r);let A=Array(14).fill(0);for(let b=1;b<14;b++){let w=W.find(v=>v%b===0);A[b]=m[b]||(w?w/b:0);}for(let b=1;b<14;b++)if(!m[b]&&A[b])A[b]=Math.min(A[b],1+Math.max(...inc[b].map(([d])=>Math.floor(d/(14-b)))));for(let j=0;j<E.length;j++){let[b,d]=E[j];if((F&(1<<j))&&A[b]&&A[d]&&!bad(A,b,d))return;}if(!r){if(A.slice(1).some(x=>!x))return;for(let q of [14,17,19,23,29,31,37,41,43,47,53]){for(let a=1;a*2<=q;a++){if(W.every(v=>{let x=(v*a)%q;return 14*Math.min(x,q-x)>q;}))return;}}}if(!G){G=[[[0,1],[1,2]]];for(let z of W)G=subtract(G,z);}
function normalized(p){let g=gcd(...p);return [p[0]/g,p[1]/g].join('/');}
let key=r+'|'+A.join(',')+'|'+G.map(([l,h])=>normalized(l)+':'+normalized(h)).join(',');let old=seen.get(key);if(old&&old.some(B=>B.every(z=>banned.has(z)))){stats.memo++;return;}let B=[...banned];seen.set(key,(old||[]).filter(C=>!B.every(z=>C.includes(z))).concat([B]));
let H=G.map(([l,h])=>2*h[0]===h[1]?[l,[l[1]-l[0],l[1]]]:[l,h]);let [L,X]=gap(H);if(L[0]===0){if(r){stats.unresolved.push({reason:'partial-cover',m:[...m],W,r,F});return;}let a=Array(14).fill(0);for(let b=1;b<14;b++){let w=W.find(z=>!(z%b));if(!w)return;a[b]=w/b;}let actual=E.reduce((q,[b,d],i)=>bad(a,b,d)?q|(1<<i):q,0);if(actual===F)stats.hits.push({W,a,F});return;}if(!r)return;if(r>=7){stats.unresolved.push({reason:'r>=7',m:[...m],W,r,F});return;}

// Compile all inherited bad-neighbor lower bounds into forbidden small multiples.
let forbidden=new Set(banned),missing=1;function rejectMultiples(d,low){for(let z=d;z<low;z+=d)forbidden.add(z);}
for(let b=1;b<14;b++){if(m[b])rejectMultiples(b,b*m[b]);if(r===1&&!A[b])missing=missing*b/gcd(missing,b);}
for(let j=0;j<E.length;j++)if(F&(1<<j)){let[b,d]=E[j];if(A[d])rejectMultiples(b,Math.floor(b*d*A[d]/(14*A[d]-b))+1);if(A[b])rejectMultiples(d,Math.floor(b*d*A[b]/(14*A[b]-d))+1);rejectMultiples(b*d,Math.floor(b*d/7)+1);}
function intervalLen([l,h]){let x=[h[0]*l[1]-l[0]*h[1],h[1]*l[1]],g=gcd(...x);return x.map(t=>t/g);}
function menu(X,L,stop){let num=r===1?L[1]:6*r*L[1],den=r===1?7*L[0]:7*(7-r)*L[0];if(!Number.isSafeInteger(num)||!Number.isSafeInteger(den))throw Error('unsafe bound');let lim=Math.floor(num/den);while((lim+1)*den<=num)lim++;while(lim*den>num)lim--;stats.bound=Math.max(stats.bound,lim);if(lim>10000)return null;
let C=[];let[l,h]=X,delta=h[0]*l[1]-l[0]*h[1];for(let z=missing;z<=lim;z+=missing){if(forbidden.has(z))continue;function J(p){let[a,b]=p,v=z*a,k=Math.floor(v/b),t=v-k*b;return 2*k*b+Math.min(14*t,b)+Math.max(0,14*t-13*b);}
let lhs=r*(J(h)*l[1]-J(l)*h[1]),rhs=14*z*delta;if(!Number.isSafeInteger(lhs)||!Number.isSafeInteger(rhs))throw Error('unsafe mass');if(lhs<rhs)continue;C.push(z);if(C.length>stop)return undefined;}return C;}
let choices=menu(X,L,Infinity);if(choices===null){stats.unresolved.push({reason:'limit',m:[...m],W,r,F});return;}if(!choices.length){stats.deadMenu++;return;}
if(r===1){for(let z of choices){if(W.includes(z))throw Error("positive mass duplicate");stats.tested++;let ok=G.every(([l,h])=>Math.ceil((14*z*h[0]-h[1])/(14*h[1]))<=Math.floor((14*z*l[0]+l[1])/(14*l[1])));if(!ok){stats.phaseReject++;continue;}stats.maxSpeed=Math.max(stats.maxSpeed,z);complete(m,[...W,z].sort((a,b)=>a-b),0,[],banned);}return;}
let rootMenu=(r===6&&W.length===7)?ROOTMENUS.find(x=>x.W.join(',')===W.join(','))?.mix.C:null;
let ranked=H.map(X=>({X,L:intervalLen(X)})).sort((a,b)=>compare(b.L,a.L));let menus=[choices];
for(let o of ranked.slice(1,Math.min(8,r+3))){let C=menu(o.X,o.L,r<=3?Math.max(choices.length,200):Math.max(choices.length,100));if(C){menus.push(C);if(C.length<choices.length)choices=C;}if(!choices.length){stats.deadMenu++;return;}}
if(rootMenu){menus.push(rootMenu);if(rootMenu.length<choices.length)choices=rootMenu;}

if(r>=4&&choices.length>8){
  let shortlist=ranked.slice(0,Math.min(5,ranked.length));
  function mixmenu(ids,stop){
    let intervals=ids.map(i=>shortlist[i].X), deltas=intervals.map(([l,h])=>BigInt(h[0]*l[1]-l[0]*h[1])), D=deltas.reduce((a,b)=>a*b,1n);
    let weights=deltas.map(x=>D/x),k=BigInt(ids.length),inv=intervals.reduce((s,[l,h],i)=>s+weights[i]*BigInt(l[1]*h[1]),0n);
    let lim=Number(6n*BigInt(r)*inv/(7n*BigInt(7-r)*k*D));
    if(lim>10000)return null;let C=[];
    function J(p,z){let[a,b]=p,v=z*a,j=Math.floor(v/b),t=v-j*b;return BigInt(2*j*b+Math.min(14*t,b)+Math.max(0,14*t-13*b))}
    for(let z=missing;z<=lim;z+=missing){if(forbidden.has(z))continue;let tot=intervals.reduce((s,[l,h],i)=>s+weights[i]*(J(h,z)*BigInt(l[1])-J(l,z)*BigInt(h[1])),0n);if(BigInt(r)*tot<14n*BigInt(z)*k*D)continue;C.push(z);if(C.length>stop)return null;}
    return C;
  }
  let mixes=[];
  for(let i=0;i<shortlist.length;i++)for(let j=i+1;j<shortlist.length;j++){
    let C=mixmenu([i,j],Math.max(choices.length,25));if(C){mixes.push(C);if(C.length<choices.length)choices=C;if(!C.length){stats.deadMenu++;return;}}
  }
  mixes.sort((a,b)=>a.length-b.length);menus.push(...mixes.slice(0,2));
}


if(r===6&&W.length===7&&choices.length>8){
 let shortlist=ranked.slice(0,Math.min(5,ranked.length)),d=shortlist.length;
 let maxlim=Math.min(10000,Math.ceil(6*r/(7*(7-r))*Math.max(...shortlist.map(x=>x.L[1]/x.L[0]))));
 let Z=[],V=[];
 function J(p,z){let[a,b]=p,v=z*a,j=Math.floor(v/b),t=v-j*b;return 2*j*b+Math.min(14*t,b)+Math.max(0,14*t-13*b)}
 for(let z=missing;z<=maxlim;z+=missing)if(!forbidden.has(z)){
  Z.push(z);V.push(shortlist.map(({X:[l,h]})=>r*(J(h,z)*l[1]-J(l,z)*h[1])/(14*z*(h[0]*l[1]-l[0]*h[1]))-1));
 }
 let cand=[];for(let b=1;b<4**d;b++){let a=Array.from({length:d},(_,i)=>(b>>(2*i))&3);let n=0;for(let v of V){let t=0;for(let i=0;i<d;i++)t+=a[i]*v[i];if(t>=-1e-10)n++;if(n>choices.length)break}if(n<=choices.length)cand.push({a,n})}
 cand.sort((a,b)=>a.n-b.n);
 let old=choices.length,selected=[];
 for(let {a} of cand.slice(0,8)){
  let Is=shortlist.map(x=>x.X),D=Is.map(([l,h])=>BigInt(h[0]*l[1]-l[0]*h[1])).reduce((x,y)=>x*y,1n),ws=Is.map(([l,h],i)=>BigInt(a[i])*D/BigInt(h[0]*l[1]-l[0]*h[1])),k=BigInt(a.reduce((x,y)=>x+y,0)),inv=Is.reduce((s,[l,h],i)=>s+ws[i]*BigInt(l[1]*h[1]),0n),lim=Number(6n*BigInt(r)*inv/(7n*BigInt(7-r)*k*D));
  if(lim>10000)continue;
  let C=[];for(let z=missing;z<=lim;z+=missing)if(!forbidden.has(z)){
   let tot=Is.reduce((s,[l,h],i)=>s+ws[i]*BigInt(J(h,z)*l[1]-J(l,z)*h[1]),0n);
   if(BigInt(r)*tot>=14n*BigInt(z)*k*D)C.push(z);
  }
  if(C.length<choices.length)choices=C;
  if(!selected.some(x=>x.join(',')===C.join(',')))selected.push(C);
 }
 menus.push(...selected.slice(0,2));
 notify({W,old,opt:choices.length,selected:selected.map(x=>x.length)});
 if(!choices.length)return;
}
let masks=new Map;for(let j=0;j<menus.length;j++)for(let z of menus[j])masks.set(z,(masks.get(z)||0)|(1<<j));
let full=(1<<menus.length)-1,types=[...new Set(masks.values())];
let need=Array(full+1).fill(99);need[full]=0;for(let i=full-1;i>=0;i--)for(let mask of types){let nxt=i|mask;if(nxt!==i)need[i]=Math.min(need[i],need[nxt]+1);}
if(need[0]>r){stats.hallReject++;return;}
let bb=new Set(banned);for(let z of choices){if(need[masks.get(z)]>r-1){stats.hallReject++;bb.add(z);continue;}if(W.includes(z))throw Error("positive mass duplicate");stats.tested++;stats.maxSpeed=Math.max(stats.maxSpeed,z);complete(m,[...W,z].sort((a,b)=>a-b),r-1,subtract(G,z),bb);bb.add(z);}}



const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
for(let U=0;U<8192;U++){let unknown=b=>!!(U&(1<<(b-1)));let force=0;for(let j=0;j<E.length;j++){let[b,d]=E[j];if(unknown(b)||unknown(d))force|=1<<j;}if(pop(force)>k)continue;
let cap=Array(14).fill(0),ok=true;for(let b=1;b<14;b++)if(!unknown(b)){let C=0;for(let[d,j]of inc[b])if(!unknown(d))C=Math.max(C,Math.floor(d/(14-b)));if(!C){ok=false;break;}cap[b]=C;}if(!ok)continue;stats.patterns++;if(U)stats.unboundPatterns++;
let m=Array(14).fill(0);function rec(b,F0){if(pop(F0)>k)return;if(b===14){if(pop(F0)!==k)return;for(let d=1;d<14;d++)if(!unknown(d)&&!inc[d].some(([e,j])=>!(F0&(1<<j))))return;stats.raw++;if(U)stats.rawUnbound++;F=F0;let W=[...new Set(m.slice(1).map((x,i)=>x*(i+1)).filter(Boolean))].sort((a,b)=>a-b);for(let i=1;i<14;i++)if(m[i]&&W.find(z=>z%i===0)!==i*m[i])return;stats.inventories++;if(U)stats.unboundInv++;seen.clear();let r=13-W.length;stats.free[r]=(stats.free[r]||0)+1;if(U)stats.unboundFree[r]=(stats.unboundFree[r]||0)+1;if(r<minR||r>maxR)return;let i0=idx++;if(i0<start||i0>=end)return;complete(m,W,r);stats.inventoryDone++;if(stats.inventoryDone%100===0||minR>=6)notify(JSON.stringify({i0,W,k,rmin:minR,rmax:maxR,done:stats.inventoryDone,nodes:stats.nodes,hits:stats.hits.length,unresolved:stats.unresolved.length}));return;}
if(!cap[b])return rec(b+1,F0);for(let x=1;x<=cap[b];x++){m[b]=x;let mask=F0;for(let[d,j]of inc[b])if(d<b&&m[d]&&bad(m,b,d))mask|=1<<j;rec(b+1,mask);}m[b]=0;}
rec(1,force);}
return stats;}





const [k=15,r=6,start=5,end=25]=process.argv.slice(2).map(Number);console.log(JSON.stringify(calc(k,r,r,start,end)));
