# Rank25 six-surplus: concentrated (5,2,2) profile excluded

25 Dec 2026. Direct extension of [5,3 finite core exclusion](https://github.com/eliottcassidy2000/each-problem/commit/8ea0823962f8c3af54c78bfe9aaf15263ca823bc) and [joint failure/support bank](https://github.com/eliottcassidy2000/each-problem/commit/0e6738c666d01bb36cf8d0df923f2a137df39b70). Conditional rank25 carrier of 12 sites and twelve edge-disjoint three-edge forest menus. Another concentrated surplus profile is ruled out, not unrestricted Erdős151.

## Distinct secondary pairs

The five-menu cut U accounts for one joint failure per internal pair. Each of the two double cuts adds one pair occurrence. If neither pair is repeated, no secondary pair is wholly inside U (it would repeat). Remove at most one of the seven external menus per secondary pair: if it involves U, remove its external endpoint, otherwise remove either endpoint. At least five clean menus remain, meeting all of U and one another with F0. Within U all pairs have F1, so the two shore types and complete relaxed free-edge chart from the preceding 5,3 proof apply verbatim. Impossible.

## Repeated secondary pair

Since F=2 is impossible and there are only three nonsingleton cuts, every repeated pair must occur on all three, so both double cuts use the same pair inside U. Its joint failure count is3; the only component banks with F3 are (3,3,3) or (5,2,2). They have obvious cut assignments of their components to six-site shores: left edge count is either2 or4 (three 3-vertex trees, or one 5-vertex tree plus two isolated edges). All other pairs in U have F1 and thus x_i+x_j∈{0,1,5,6} for their left edge counts.

Among the three nonexceptional menus, all x≤1 or all x≥2, as opposite types cannot coexist. Swap shores so all three≥2. Both members of the exceptional pair must also have x≥2 by their F1 relations to these three. Their sum must be4, hence both x=2, and the other three have x=3. The exceptional pair's two L fragments use four edges: precisely two disjoint 3-vertex trees, or a single 5-vertex tree. Their R edges respectively form a 3-vertex path or two vertex-disjoint pairs. Every ordinary L-only menu plus either 2-edge L fragment must be a spanning six-site tree by the F1 component bank; L-only pairs have connected six-site union. All seven external menus have F0 with all U and one another, since every exceptional join lies within U.

## Finite chart and exclusion

Fix the first two-edge L fragment up to permutation, adjacent or disjoint. Enumerate all second two-edge fragments disjoint from it, retaining exactly the two L union component types above, with the corresponding R pair overlap. Fix the first R edge {6,7} and second {7,8} or {8,9} by relabeling R. Enumerate unordered triples of disjoint pure L forests satisfying the six connectedness tests with two mixed fragments and three tests with one another. Exact chart counts 96 and 3344, collapsing to 1492 distinct signatures of named support masks, two free L edges and second R pair type. This forgets only internal edge structure irrelevant to the deliberately relaxed clean-menu upper bank.

Enumerate every candidate clean support of size4,5,6 with union size7 against each core support. Enumerate every three-edge subset covering it using unused edges: the two free L edges and all outside-L edges except the two used R edges. Form the graph in which candidate pairs are adjacent iff disjoint as edge sets and their support union has exactly seven sites. An actual clean collection of seven would be a 7-clique even here. The exhaustive maximum-clique histogram over 1492 core signatures is: max1 on 720; max2 on 736; max3 on 36. Thus no clean seven, in fact no clean four. The repeated case is excluded too.

Next remaining concentrated profiles (4,4), (4,3,2), (4,2,2,2), (3,3,3), (3,3,2,2). The exact two-shore chart is finite, not a full-carrier proof.

## Exact integer replay
```js
let L=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)L.push([i,j]);let pc=x=>{let r=0;while(x){x&=x-1;r++}return r},support=m=>L.reduce((s,[a,b],i)=>m>>i&1?s|1<<a|1<<b:s,0);
function comps(m){let seen=0,out=[];for(let i=0;i<6;i++)if(!(seen>>i&1)){let s=1<<i;for(let t=0;t<6;t++)for(let j=0;j<15;j++)if(m>>j&1){let [u,v]=L[j];if(s>>u&1||s>>v&1)s|=1<<u|1<<v}seen|=s;if(pc(s)>1)out.push(pc(s))}return out.sort((a,b)=>a-b).join()}
let forests=[],pairs=[];for(let m=0;m<1<<15;m++){if(pc(m)===3&&pc(support(m))>=4)forests.push(m);if(pc(m)===2)pairs.push(m)}
let cfg=new Map(),counts=[];
for(let shape of [[[0,1],[0,2]],[[0,1],[2,3]]]){let f=shape.reduce((m,e)=>m|1<<L.findIndex(x=>x.join()===e.join()),0),ct=0;
for(let g of pairs)if(!(g&f)){let t=comps(f|g);if(t!=="3,3"&&t!=="5")continue;let R2=t==="3,3"?384:768;let pool=forests.filter(m=>!(m&(f|g))&&comps(m|f)==="6"&&comps(m|g)==="6");
for(let i=0;i<pool.length;i++)for(let j=i+1;j<pool.length;j++)if(!(pool[i]&pool[j])&&comps(pool[i]|pool[j])==="6")for(let k=j+1;k<pool.length;k++)if(!(pool[k]&(pool[i]|pool[j]))&&comps(pool[k]|pool[i])==="6"&&comps(pool[k]|pool[j])==="6"){
let s=[support(f)|192,support(g)|R2,support(pool[i]),support(pool[j]),support(pool[k])].sort((a,b)=>a-b),free=32767^(f|g|pool[i]|pool[j]|pool[k]);cfg.set([R2,free,...s].join(),{s,free,R2});ct++;
}}counts.push(ct)}
let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)E.push({s:1<<i|1<<j,m:1n<<BigInt(i*12+j)});
let all=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)>=4&&pc(x)<=6),stats={},maxall=0;
for(let c of cfg.values()){let vs=all.filter(x=>c.s.every(a=>pc(x|a)===7));let allowed=E.filter(x=>{if(x.s===192||x.s===c.R2)return false;if((x.s&63)!==x.s)return true;return L.some(([i,j],k)=>c.free>>k&1&&x.s===(1<<i|1<<j))});let V=[];
for(let s of vs){let eg=allowed.filter(x=>(x.s&s)===x.s);for(let i=0;i<eg.length;i++)for(let j=i+1;j<eg.length;j++)for(let k=j+1;k<eg.length;k++)if((eg[i].s|eg[j].s|eg[k].s)===s)V.push({s,m:eg[i].m|eg[j].m|eg[k].m})}
let adj=V.map((x,i)=>V.map((y,j)=>j>i&&pc(x.s|y.s)===7&&!(x.m&y.m)?j:-1).filter(j=>j>=0)),max=0;
function f(S,rest){if(S.length>max)max=S.length;if(max>=7)return;while(rest.length){let j=rest.shift();f([...S,j],rest.filter(k=>adj[j].includes(k)));if(max>=7)return}}
f([],V.map((_,i)=>i));stats[max]=(stats[max]??0)+1;maxall=Math.max(maxall,max)}
if(counts.join()!=="96,3344"||cfg.size!==1492||JSON.stringify(stats)!=='{"1":720,"2":736,"3":36}'||maxall!==3)throw Error("census");
```

The proof retains the physical free edges and repeated-pair distinction before testing support unions. It is an extension of the existing 5,3 chart, not a duplicate full carrier search.