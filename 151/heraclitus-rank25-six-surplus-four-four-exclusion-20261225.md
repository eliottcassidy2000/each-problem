# Rank25 six-surplus: both four/four cut configurations excluded

25 Dec 2026. Conditional rank25 carrier of twelve sites and twelve edge-disjoint three-edge forest menus. Direct continuation of [five/three exclusion](https://github.com/eliottcassidy2000/each-problem/commit/8ea0823962f8c3af54c78bfe9aaf15263ca823bc), [five/two/two exclusion](https://github.com/eliottcassidy2000/each-problem/commit/ad7f97bdf95da94f9c21d752e4ffbb97379a5d2c), using the [joint failure bank](https://github.com/eliottcassidy2000/each-problem/commit/0e6738c666d01bb36cf8d0df923f2a137df39b70). This excludes one further concentrated multiplicity profile, not unrestricted Erdős #151.

## Two-cut geometry

Let U,V be the sets of four failed menus of the two nonsingleton cuts. Pair count F=2 is impossible, so U∩V has at most one menu. Inside either four-set all pair counts are F1, and any other pair is F0. An F1 pair has component bank (6) or (6,2), thus necessarily union support 6 or8; an F0 pair has union support exactly7.

Fix the first balanced cut L|R, six sites on each shore. Every U menu lies within the shores and two such menus have x_i+x_j∈{0,1,5,6} for their L edge counts x_i. As before, all x_i≤1 or all x_i≥2, and swapping shores makes at most one x_i=2 and every other x_i=3. There are two types: four three-edge forests entirely on L, or three entirely on L plus one two-edge L fragment with a single R edge. All pure forest pairs form a connected six-site union; the mixed fragment and each pure forest form a connected five-edge tree on L, and the R edge supplies the other component. Fix the R edge {6,7} in the mixed case. Enumerate rooted shape representatives of one pure forest or the mixed fragment, then disjoint connected pair choices for the other three.

## Complete finite reduction

The rooted six-site census gives unordered-choice counts 1676,7424 (the two mixed types), 25040,11752,4396,3720 (the four pure types). Keep only the literal U support multiset and unused L edge mask, plus the mixed flag. There are 26,532 distinct signatures (4,428 mixed and 22,104 pure). No internal edges outside L have been used except the fixed R edge in the mixed case.

There must be **five mutually clean outside menus** with F0 against every U: if U,V disjoint use the four outside both plus one V member; if they intersect use the five outside both. Enumerate support cliques first (6,5,4-site supports with all unions exactly7), and then do an exact disjoint-three-edge allocation on their named free edges. It leaves only 150 core signatures, 43 mixed and107 pure. Under physical relabeling of the six L sites they collapse to seven representatives, five mixed and two pure. The exact masks (bit convention 0..5 L,6..11 R, L edges in lex order) are:

[
  {
    "s": [
      63,
      63,
      63,
      199
    ],
    "free": 28704,
    "isMixed": true
  },
  {
    "s": [
      59,
      63,
      63,
      199
    ],
    "free": 21024,
    "isMixed": true
  },
  {
    "s": [
      62,
      63,
      63,
      199
    ],
    "free": 12336,
    "isMixed": true
  },
  {
    "s": [
      63,
      63,
      63,
      207
    ],
    "free": 17488,
    "isMixed": true
  },
  {
    "s": [
      59,
      63,
      63,
      207
    ],
    "free": 3152,
    "isMixed": true
  },
  {
    "s": [
      31,
      63,
      63,
      63
    ],
    "free": 16912,
    "isMixed": false
  },
  {
    "s": [
      63,
      63,
      63,
      63
    ],
    "free": 1104,
    "isMixed": false
  }
]

Now test both possibilities for the remaining eight menus on each of these seven charts.

* If U,V disjoint: four special menus B in V have pairwise union support 6 or8, and four ordinary menus W have pairwise union 7 and union 7 with every B. All eight have union 7 with every U.
* If |U∩V|=1: choose which U menu is shared. Three remaining special menus B have union support 6 or8 with that one and with each other, and support union7 with the other three U. There are five ordinary W outside both; they have union7 with every U, every B, and each other.

The replay enumerates the ordinary support clique, then the special supports (allowing repeated names if their F1 union size permits that), and asks whether *all eight* admit distinct physical edges, using the exact free-edge mask. Both cases fail for all seven core representatives. We never required connectedness for the outside menus or imposed the second cut's internal-shore structure, so these are necessary conditions in an intentionally relaxed larger bank. The exclusion is consequently valid. Remaining concentrated profiles: (4,3,2), (4,2,2,2), (3,3,3), (3,3,2,2).

## Exact replay

First function enumerates actual core choices and the five-clean-menu reduction, second function checks both outside patterns. The intermediate quotient is just all 720 permutations of L; R labels are fixed, and the R-edge occupancy is retained. The final output must be [[],[]].

```js
const notify=console.log;
function solve44(){
let L=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)L.push([i,j]);let pc=x=>{let r=0;while(x){x&=x-1;r++}return r},bits=Array.from({length:4096},(_,i)=>pc(i));let support=m=>L.reduce((s,[a,b],i)=>m>>i&1?s|1<<a|1<<b:s,0);
function connected(m){let s=1;for(let t=0;t<6;t++)for(let i=0;i<15;i++)if(m>>i&1){let [u,v]=L[i];if(s>>u&1||s>>v&1)s|=1<<u|1<<v}return s===63}
let trees=[];for(let m=0;m<1<<15;m++)if(pc(m)===3&&pc(support(m))>=4)trees.push({m,s:support(m)});
let mixed=[[[0,1],[0,2]],[[0,1],[2,3]]],pure=[[[0,1],[2,3],[4,5]],[[0,1],[1,2],[3,4]],[[0,1],[1,2],[2,3]],[[0,1],[0,2],[0,3]]];let cfg=new Map(),counts=[];
for(let shape of [...mixed,...pure]){let isMixed=shape.length===2,f=shape.reduce((m,e)=>m|1<<L.findIndex(x=>x.join()===e.join()),0);let t=trees.filter(x=>!(x.m&f)&&connected(x.m|f)),adj=t.map((x,i)=>t.map((y,j)=>j>i&&!(x.m&y.m)&&connected(x.m|y.m)?j:-1).filter(j=>j>=0)),ct=0;for(let i=0;i<t.length;i++)for(let j of adj[i])for(let k of adj[j])if(adj[i].includes(k)){let ms=[t[i],t[j],t[k]],s=ms.map(x=>x.s),free=32767^(f|ms.reduce((a,x)=>a|x.m,0));s.push(support(f)|(isMixed?192:0));s.sort((a,b)=>a-b);cfg.set([isMixed?1:0,free,...s].join(),{s,free,isMixed});ct++}counts.push(ct)}notify({counts,cfg:cfg.size});
let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),l:i<6&&j<6?L.findIndex(e=>e[0]===i&&e[1]===j):-1});
let all=Array.from({length:4096},(_,i)=>i).filter(x=>bits[x]>=4&&bits[x]<=6), bank=new Map();
for(let s of all){let eg=E.filter(x=>(x.s&s)===x.s),a=[];for(let i=0;i<eg.length;i++)for(let j=i+1;j<eg.length;j++)for(let k=j+1;k<eg.length;k++)if((eg[i].s|eg[j].s|eg[k].s)===s){let t=[eg[i],eg[j],eg[k]],l=t.reduce((a,e)=>e.l<0?a:a|1<<e.l,0),r=t.some(e=>e.s===192);a.push({m:eg[i].m|eg[j].m|eg[k].m,l,r})}bank.set(s,a)}
let stats=[{},{}],surv=[],done=0;for(let c of cfg.values()){
let ss=all.filter(x=>c.s.every(a=>bits[x|a]===7)).map(s=>({s,v:bank.get(s).filter(e=>(e.l&c.free)===e.l&&(!c.isMixed||!e.r))})).filter(x=>x.v.length);let hit=false;
function tryEdges(S){let lists=S.map(s=>s.v).sort((a,b)=>a.length-b.length);function f(i,m){if(i===lists.length)return true;for(let e of lists[i])if(!(m&e.m)&&f(i+1,m|e.m))return true;return false}return f(0,0n)}
function dfs(S,rest){if(S.length===5)return tryEdges(S);if(S.length+rest.length<5)return false;while(rest.length){let j=rest.shift();if(dfs([...S,j],rest.filter(k=>bits[k.s|j.s]===7)))return true;if(S.length+rest.length<5)break}return false}
hit=dfs([],ss);let t=stats[c.isMixed?0:1];t[hit?1:0]=(t[hit?1:0]??0)+1;if(hit)surv.push(c);if(++done%3000===0)notify({done,surv:surv.length});}
return{counts,cfg:cfg.size,stats,surv}
}
function full44(cases){
const bits=Array.from({length:4096},(_,i)=>{let n=0;while(i){i&=i-1;n++}return n}),all=Array.from({length:4096},(_,i)=>i).filter(i=>bits[i]>=4&&bits[i]<=6);
let L=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)L.push([i,j]);let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),l:i<6&&j<6?L.findIndex(e=>e[0]===i&&e[1]===j):-1});
let bank=new Map();for(let s of all){let eg=E.filter(x=>(x.s&s)===x.s),a=[];for(let i=0;i<eg.length;i++)for(let j=i+1;j<eg.length;j++)for(let k=j+1;k<eg.length;k++)if((eg[i].s|eg[j].s|eg[k].s)===s){let t=[eg[i],eg[j],eg[k]],l=t.reduce((a,e)=>e.l<0?a:a|1<<e.l,0),r=t.some(e=>e.s===192);a.push({m:eg[i].m|eg[j].m|eg[k].m,l,r})}bank.set(s,a)}
let survivors=[[],[]],count=0;function F0(a,b){return bits[a|b]===7}function F1(a,b){let w=bits[a|b];return w===6||w===8}
for(let c of cases){let make=s=>({s,v:bank.get(s).filter(e=>(e.l&c.free)===e.l&&(!c.isMixed||!e.r))});let clean=all.filter(s=>c.s.every(a=>F0(a,s))).map(make).filter(x=>x.v.length);
function compatible(S){let lists=S.map(x=>x.v).sort((a,b)=>a.length-b.length);function f(i,m){if(i===lists.length)return true;for(let e of lists[i])if(!(m&e.m)&&f(i+1,m|e.m))return true;return false}return f(0,0n)}
function test(Wsize,Bsize,Bank){let witness=null;
function badDFS(B,rest,W){if(B.length===Bsize){if(compatible([...B,...W])){witness={B:B.map(x=>x.s),W:W.map(x=>x.s)};return true}return false}for(let j=0;j<rest.length;j++){let x=rest[j];if(badDFS([...B,x],rest.slice(j).filter(y=>F1(x.s,y.s)),W))return true}return false}
function Wfirst(W,rest,B){if(W.length===Wsize)return compatible(W)&&badDFS([],B,W);if(W.length+rest.length<Wsize||!B.length)return false;while(rest.length){let x=rest.shift();if(Wfirst([...W,x],rest.filter(y=>F0(x.s,y.s)),B.filter(y=>F0(x.s,y.s))))return true;if(W.length+rest.length<Wsize)break}return false}
Wfirst([],clean.slice(),Bank);return witness}
let a=test(4,4,clean);if(a)survivors[0].push({c,a});
for(let i=0;i<4;i++){let b=all.filter(s=>c.s.every((a,j)=>i===j?F1(a,s):F0(a,s))).map(make).filter(x=>x.v.length),a=test(5,3,b);if(a){survivors[1].push({c,i,a});break}}
notify({case:++count,remaining:survivors.map(x=>x.length)});
}
return survivors
}
let r=solve44();if(r.counts.join()!=="1676,7424,25040,11752,4396,3720"||r.cfg!==26532||r.surv.length!==150||JSON.stringify(r.stats)!=='[{"0":4385,"1":43},{"0":21997,"1":107}]')throw Error("five-clean census");
let L=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)L.push([i,j]);let perms=[];function perm(a,r){if(!r.length){perms.push(a);return}for(let i=0;i<r.length;i++)perm([...a,r[i]],r.filter((_,j)=>i!==j))}perm([],[0,1,2,3,4,5]);let by=new Map();for(let c of r.surv){let best=null;for(let p of perms){let free=0;for(let k=0;k<15;k++)if(c.free>>k&1){let [a,b]=L[k],u=Math.min(p[a],p[b]),v=Math.max(p[a],p[b]),j=L.findIndex(e=>e[0]===u&&e[1]===v);free|=1<<j}let ss=c.s.map(s=>{let u=s&~63;for(let k=0;k<6;k++)if(s>>k&1)u|=1<<p[k];return u}).sort((a,b)=>a-b),key=[+c.isMixed,free,...ss].join(",");if(best===null||key<best)best=key}by.set(best,c)}
let q=[...by.values()];if(q.length!==7)throw Error("core orbit check");let res=full44(q);if(res[0].length||res[1].length)throw Error("surviving four/four");console.log(res);
```

The finite exclusion does not require a SAT solver, a numerical tolerance or a claim about untested mixtures.
