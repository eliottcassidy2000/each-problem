# One additive repair and the exterior-owner tariff on the ten prism-free degree-ten link cards

For the ten prism-free weak failures in the [cobipartite degree-ten link census](https://github.com/eliottcassidy2000/each-problem/commit/1c26c4e9298235bbaf78427a08ce078ee31d7fee), exactly **1,224 named triangle-free masks** are actual precolor failures on their fixed canonical representatives. Every one admits at least **three different cross-shore single-edge additions** that repair the apex extension locally. No old mark has to be removed. If the old mask is part of a full exterior selector and all these local repairs are physically blocked, there must be **at least three exterior owners**. The exact minimum numbers to block *all* locally repairing single-edge additions, cross-shore or otherwise, are three for 288 masks, four for 934, and five for two. These are sharp as incidences of triangle-free marks, not claims that the blocking constructions automatically cover every old maximal clique. In particular any such link with at most two outside common-mark witnesses is reducible.

## Why the computation proves the full local statement

For each choice W of newly marked neighbors of the apex, a failure can be certified either by a marked edge internal to W or by leaving an entire maximal link clique disjoint from W unmarked. The peer's weak dual branches on exactly those requirements. Here exhaust all branches instead of stopping at the first obstruction. Each leaf is an on/off cube: every triangle-free completion in that cube is bad, and every bad mask lies in one of the cubes. Enumerate the remaining free marks at each leaf and merge equal exact masks. Then test all single additions that do not close a triangle in the link. A subset W that is already incompatible with the old on mask need not be tested after adding a mark, but an addition is allowed to cover more than one old missed clique. Counts are on named masks, not quotient masks.

For fixed Q let F be its local repair edge list. Define a simple conflict graph on F by joining e,f if their combined endpoints contain a marked edge of Q. A vertex outside the link blocks a proposed repair precisely by having both existing marked legs to that edge. The set it blocks must be independent in the conflict graph; conversely any conflict-independent repair set can be blocked by a new owner joined by marked edges to the union of its endpoints, with no other added edges. It creates no marked triangle exactly because that union is Q-independent. Hence the chromatic number of this small conflict graph is the exact owner threshold. Multiple owners can be left mutually nonadjacent in the attaining incidence construction. If any repairing edge is not blocked, adding it preserves old coverage, and the local W then extends the actual selector. This is a restriction on ambient owners, not a universal switching argument without restrictions.

| columns | failing masks | minimum number of cross repairs | owner histogram (3,4,5) |
|---|---:|---:|---:|
|1,2,12,21,26|4|4|(3,1,0)|
|1,6,10,13,20|2|6|(0,2,0)|
|1,6,10,19,28|10|4|(6,4,0)|
|1,6,10,20,24|1144|3|(256,888,0)|
|1,6,10,20,26|22|7|(0,22,0)|
|3,5,6,9,18|4|4|(3,1,0)|
|3,5,9,14,18|10|4|(6,4,0)|
|3,5,10,20,24|2|10|(0,0,2)|
|3,5,10,20,25|10|5|(4,6,0)|
|3,5,10,22,25|16|4|(10,6,0)|

The two five-owner masks arise on the cross-cycle card [3,5,10,20,24]. The three-owner lower bound cannot be improved for the whole list. This is not a classification of unrestricted Erdős #151.

## Replay (JavaScript)
```js
function weak(C,a,b,cap=1000000){let n=a+b,F=(1<<n)-1,adj=Array.from({length:n},(_,i)=>(i<a?(1<<a)-1:F^((1<<a)-1))^(1<<i));for(let j=0;j<b;j++)for(let i=0;i<a;i++)if(C[j]>>i&1)adj[i]|=1<<(a+j),adj[a+j]|=1<<i;
let cl=[];for(let m=1;m<=F;m++){let q=F,ok=true;for(let i=0;i<n;i++)if(m>>i&1){if((adj[i]&m)!==(m^(1<<i))){ok=false;break;}q&=adj[i]}if(ok&&!q)cl.push(m)}
let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(adj[i]>>j&1)E.push([i,j]);let bits=E.map((_,i)=>1n<<BigInt(i)),edgeMask=m=>E.reduce((z,[i,j],k)=>(m>>i&1)&&(m>>j&1)?z|bits[k]:z,0n);
let CEdges=cl.map(edgeMask),W=[];for(let m=0;m<=F;m++){let pos=edgeMask(m),neg=cl.map((c,i)=>!(c&m)?CEdges[i]:null).filter(c=>c!==null);neg=neg.filter((x,i)=>!neg.some((y,j)=>i!==j&&(y&x)===y&&(x!==y||j<i)));W.push({pos,neg})}
W.sort((x,y)=>x.neg.length-y.neg.length);const cubes=[];let Q=Array(n).fill(0),seen=new Set(),calls=0,limited=false;
function rec(on,off){if(calls++>=cap){limited=true;return null}let key=on+','+off;if(seen.has(key))return null;seen.add(key);let best=null;
for(let w of W){if(w.pos&on||w.neg.some(m=>(m&off)===m))continue;let opt=[];for(let i=0;i<E.length;i++)if((w.pos&bits[i])&&!(off&bits[i])){let [x,y]=E[i];if(!(Q[x]&Q[y]))opt.push([i,bits[i]])}for(let m of w.neg)if(!(m&on))opt.push([-1,m]);if(!opt.length)return null;if(best===null||opt.length<best.length){best=opt;if(best.length===1)break}}
if(best===null){cubes.push([on,off]);return null;}for(let [i,m] of best){if(i===-1){let r=rec(on,off|m);if(r!==null)return r;}else{let [x,y]=E[i];Q[x]|=1<<y;Q[y]|=1<<x;let r=rec(on|m,off);Q[x]^=1<<y;Q[y]^=1<<x;if(r!==null)return r;}if(limited)return null;}return null}
rec(0n,0n);return {calls,limited,cubes,E,adj,cl}}


const repairs = function repairs(a){
 const F=(1<<10)-1,E=a.E,bits=E.map((_,i)=>1n<<BigInt(i));
 const em=m=> E.reduce((s,[x,y],i)=>((m>>x&1)&&(m>>y&1))?s|bits[i]:s,0n);
 const tri=[];for(let m=1;m<=F;m++)if(m.toString(2).replaceAll("0","").length===3){const e=em(m);if(e.toString(2).replaceAll("0","").length===3)tri.push(e);}
 const tEdge=E.map((_,i)=>tri.filter(t=>t&bits[i]).map(t=>t^bits[i])), ce=a.cl.map(em);
 const choices=Array.from({length:F+1},(_,m)=>[em(m),ce.filter((_,i)=>!(m&a.cl[i]))]);
 function ok(q,selectors=choices){return selectors.some(([pos,neg])=>!(pos&q)&&neg.every(e=>e&q));}
 const Q=new Set;
 for(const c of a.cubes){let [on,off]=c.map(BigInt);let free=bits.filter(b=>!((on|off)&b));function go(j,m){if(j===free.length){Q.add(m);return;}go(j+1,m);const b=free[j];if(!tri.some(t=>((m|b)&t)===t))go(j+1,m|b);}go(0,on);}
 const bins={}, example={},ownerHist={};let wrong=0, crossMin=99;
 for(const q of Q){
  if(ok(q)){wrong++;continue;}
  const unmarked=bits.map((_,i)=>i).filter(i=>!(bits[i]&q)&&!tEdge[i].some(t=>(q&t)===t));
  const ready=choices.filter(([pos,neg])=>!(pos&q));
  const fixes=unmarked.filter(i=>ok(q|bits[i],ready));
  const inCross=i=>E[i][0]<5&&E[i][1]>=5;let kind=(fixes.length?"single":"no-single");
  if(!fixes.length){for(const i of unmarked){for(const j of unmarked){if(j<=i)continue;const z=q|bits[i]|bits[j];if(!tEdge[j].some(t=>(t&z)===t)&&ok(z)){kind="double";break;}}if(kind==="double")break;}}
  bins[kind]=(bins[kind]??0)+1; 
  if(!example[kind])example[kind]=[q.toString(),fixes.map(i=>E[i]),E.filter((_,i)=>q&bits[i])];
  if(fixes.length){
   const x=fixes.filter(inCross).length;crossMin=Math.min(crossMin,x);
   const f=fixes.map(i=>(1<<E[i][0])|(1<<E[i][1]));let adj=f.map((u,i)=>f.map(v=>!!(em(u|v)&q)));
   let order=adj.map((r,i)=>i).sort((x,y)=>adj[y].filter(Boolean).length-adj[x].filter(Boolean).length), col=Array(f.length).fill(0);
   let number=1;
   function color(j){if(j===f.length)return true;let i=order[j];for(let c=1;c<=number;c++){if(order.slice(0,j).some(t=>adj[i][t]&&col[t]===c))continue;col[i]=c;if(color(j+1))return true;}return false;}
   for(;number<=f.length;number++)if(color(0))break;ownerHist[number]=(ownerHist[number]??0)+1;
  }
 }
 return {C:a.C,fail:Q.size,wrong,bins,example,ownerHist,crossMin};
};
const inputs=[[1,2,12,21,26],[1,6,10,13,20],[1,6,10,19,28],[1,6,10,20,24],[1,6,10,20,26],[3,5,6,9,18],[3,5,9,14,18],[3,5,10,20,24],[3,5,10,20,25],[3,5,10,22,25]];
const s=[0,0,0,0,0,0];let total=0;
for(const C of inputs){
 const a=weak(C,5,5);
 if(a.limited)throw Error("cube cap");
 const row=repairs({C,...a});
 if(row.wrong||row.bins.single!==row.fail||row.crossMin<3)throw Error(JSON.stringify(row));
 total+=row.fail;
 for(const [k,v] of Object.entries(row.ownerHist))s[k]+=v;
 console.log(row.C,row.fail,row.crossMin,row.ownerHist);
}
if(total!==1224||s.join()!=="0,0,0,288,934,2")throw Error("histogram");
```
