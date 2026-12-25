# Rank25 six-surplus: repeated-pair branches of both triple-core profiles excluded

25 Dec 2026. Continues [four-core repeated-pair closure](https://github.com/eliottcassidy2000/each-problem/commit/03edc3fb1e15f3fd78603f98d72090b9100cf939) and the [signed Gram component bank](https://github.com/eliottcassidy2000/each-problem/commit/0e6738c666d01bb36cf8d0df923f2a137df39b70) for the conditional 12-site, twelve edge-disjoint three-edge-forest menu carrier.

The remaining concentrated profiles are (3,3,3) and (3,3,2,2). For the first, if a pair repeats then its joint failure count is exactly3 (F2 forbidden, three nonsingleton cuts). It occurs in all three cuts; all third members are different because otherwise another joint pair would repeat. For the second, F4 is impossible: ΣF=8, required k≥5 distinct F1 unicyclic pairs, and F4 would use four of eight occurrences. Two F3 repeats also leave too few. Thus the only possible repeat is a single F3 pair occurring in three cuts and at least one triple cut U.

Orient this triple's balanced shelves L|R so that all three menus have at least two L edges. The F1 graph on U excluding the repeated pair is a connected two-edge path, whose possible L sums are 0,1,5,6; this forces the common orientation. The F3 bank (3,3,3) or (5,2,2) occupies nine physical sites, so both repeated menus must use an R edge. (If at most one R edge, its component uses only two sites and the L union would need seven or more, impossible.) Consequently both mixed fragments have two L edges, one R edge; the third U menu is pure L. The R/L union component shapes are exactly

    R (2,2), L (5)
    R (3),   L (3,3).

Each mixed L fragment plus the pure L forest is a connected spanning tree on the six L sites.

## Seven clean outsiders

There are nine outsiders to U. In (3,3,3) the two other triples add two different outsiders to the repeated pair: discard those two, leaving seven clean with F0 against U and one another. In (3,3,2,2):
* if the repeat uses both triples and one double, discard the third member of the other triple and at most one outside endpoint of the remaining double;
* if it uses one triple and both doubles, discard at most two outsiders from the other triple, retaining at most one member of it outside U and none if it intersects U.

The other triple cannot intersect U in two sites without generating another repeated pair, so the above deletion count is sufficient. Thus seven mutually clean outsiders are always required.

## Complete finite replay

As in the four-core proof, fix the first two-edge L fragment up to permutation, fix first R edge {6,7}, and independently choose adjacent R edge {7,8} or disjoint R edge {8,9} according to the two component rows. Enumerate the second L fragment with its component bank and every pure L three-edge forest disjoint from both fragments and connected with each. There are 2690 rooted choices for L(5)/R(2,2) and 322 for L(3,3)/R(3), giving 3012 named support/unused-edge signatures.

Enumerate every outside support of sizes4..6 with union7 against every U support, and all covering edge triples from the unused L mask and all other edges except the two used R edges. Pairwise clean support union7 and edge-disjointness are necessary. The relaxed exact maximum clean allocation histogram is

| maximum | signatures |
|---:|---:|
|2|96|
|3|1092|
|4|828|
|5|996|
|6 or more|0|

Thus no repeat branches survive. In fact none fits six clean outsiders. Only the **no-repeat** branches of the two triple-core profiles remain; no unrestricted #151 proof is claimed.

```js
const notify=console.log;
function repeat4(){
let L=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)L.push([i,j]);let pc=x=>{let r=0;while(x){x&=x-1;r++}return r},bits=Array.from({length:4096},(_,i)=>pc(i)),support=m=>L.reduce((s,[a,b],i)=>m>>i&1?s|1<<a|1<<b:s,0);
function comps(m){let seen=0,out=[];for(let i=0;i<6;i++)if(!(seen>>i&1)){let s=1<<i;for(let t=0;t<6;t++)for(let j=0;j<15;j++)if(m>>j&1){let [u,v]=L[j];if(s>>u&1||s>>v&1)s|=1<<u|1<<v}seen|=s;if(pc(s)>1)out.push(pc(s))}return out.sort((a,b)=>a-b).join()}
let forests=[],pairs=[];for(let m=0;m<1<<15;m++){if(pc(m)===3&&pc(support(m))>=4)forests.push(m);if(pc(m)===2)pairs.push(m)}
let cfg=new Map(),counts={};
for(let shape of [[[0,1],[0,2]],[[0,1],[2,3]]]){let f=shape.reduce((m,e)=>m|1<<L.findIndex(x=>x.join()===e.join()),0);
for(let g of pairs)if(!(g&f)){let t=comps(f|g),rtypes=t==="5"?[768]:t==="3,3"?[384]:[];if(!rtypes.length)continue;let pool=forests.filter(m=>!(m&(f|g))&&comps(m|f)==="6"&&comps(m|g)==="6");
for(let i=0;i<pool.length;i++)for(let R2 of rtypes){
let s=[support(f)|192,support(g)|R2,support(pool[i])].sort((a,b)=>a-b),free=32767^(f|g|pool[i]);cfg.set([R2,free,...s].join(),{s,free,R2});counts[t+","+R2]=(counts[t+","+R2]??0)+1;
}}}
notify({counts,cfg:cfg.size})
let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),l:i<6&&j<6?L.findIndex(e=>e[0]===i&&e[1]===j):-1});
let all=Array.from({length:4096},(_,i)=>i).filter(x=>bits[x]>=4&&bits[x]<=6),bank=new Map();
for(let s of all){let eg=E.filter(x=>(x.s&s)===x.s),a=[];for(let i=0;i<eg.length;i++)for(let j=i+1;j<eg.length;j++)for(let k=j+1;k<eg.length;k++)if((eg[i].s|eg[j].s|eg[k].s)===s){let t=[eg[i],eg[j],eg[k]],l=t.reduce((a,e)=>e.l<0?a:a|1<<e.l,0),r=t.map(e=>e.s);a.push({m:eg[i].m|eg[j].m|eg[k].m,l,r})}bank.set(s,a)}
let surv=[],done=0,stats={};for(let c of cfg.values()){
let ss=all.filter(x=>c.s.every(a=>bits[x|a]===7)).map(s=>({s,v:bank.get(s).filter(e=>(e.l&c.free)===e.l&&!e.r.includes(192)&&!e.r.includes(c.R2))})).filter(x=>x.v.length);
function tryEdges(S){let lists=S.map(s=>s.v).sort((a,b)=>a.length-b.length);function f(i,m){if(i===lists.length)return true;for(let e of lists[i])if(!(m&e.m)&&f(i+1,m|e.m))return true;return false}return f(0,0n)}
function dfs(S,rest,k){if(S.length===k)return tryEdges(S);if(S.length+rest.length<k)return false;while(rest.length){let j=rest.shift();if(dfs([...S,j],rest.filter(k=>bits[k.s|j.s]===7),k))return true;if(S.length+rest.length<k)break}return false}
let k=7;while(k>0&&!dfs([],ss.slice(),k))k--;stats[k]=(stats[k]??0)+1;if(k>=7)surv.push(c);if(++done%2500===0)notify({done,surv:surv.length});
}
return{counts,cores:cfg.size,stats,surv}
}
let r=repeat4();if(r.cores!==3012||r.surv.length||JSON.stringify(r.stats)!=='{"2":96,"3":1092,"4":828,"5":996}')throw Error("replay");console.log(r);
```
The function name is inherited from the four-core replay, but the actual code has exactly one pure L menu and the two F3 residual rows.
