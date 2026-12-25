# Rank25 six-surplus: concentrated (5,3) cut profile excluded by two-shore finite chart

25 Dec 2026. Continues [signed Gram bounds](https://github.com/eliottcassidy2000/each-problem/commit/0e6738c666d01bb36cf8d0df923f2a137df39b70) and [both dispersed profile exclusions](https://github.com/eliottcassidy2000/each-problem/commit/dfbf11068cad8518e7579cf87a454ea79f608ad2). Conditional carrier: 12 physical sites, twelve edge-disjoint three-edge forest menus, mixture (5,3,4), assuming every balanced cut fails a menu. We exclude the concentrated multiplicity profile (5,3), without a large full-carrier enumeration. Other concentrated profiles and unrestricted Erdős151 remain open.

## 1. Two failing cuts force a five-menu core, plus five clean menus

By the joint failure bank, F=2 cannot occur. With only two nonsingleton cuts (of multiplicity five and three respectively), no pair of menus can repeat. Hence the two failed-menu sets intersect in at most one menu. For every pair in the first five-menu set U the joint failure count is exactly one, so its union components are (6) with six edges or (6,2) with six edges. Relative to that first balanced cut L|R with six sites on each side, every menu is internal to the shores. Write x_i for the edges of U_i on L. Then x_i+x_j∈{0,1,5,6} for each pair. No x≤1 can coexist with x≥2, and after swapping shores at most one x_i=2 and all others are3. Thus there are only two core types:
* five entirely-L forests, filling K6;
* four entirely-L forests plus one two-edge L forest and one R edge, using 14 of the 15 L edges.

There also exist five distinct other menus V that have F=0 with every U and with one another. If the two failed-menu sets intersect, use the five outside U that are not in the three-menu set. If disjoint, choose four outside both sets and one from the second cut. In both cases every U–V and V–V joint union is the F0 component bank (7), in particular literal union support size seven. All these menus are edge-disjoint.

## 2. Enumerate only the six-site core

Every entirely-L pair must have six-site connected union (six edges). In the mixed case the two-edge L fragment together with each pure L menu must be a connected five-edge tree on all six L sites: their union with the separate R edge is (6,2), and there are no other R edges in that pair. In the pure case fix any one of the five menus. Under a permutation of L, a three-edge forest has four types: three disjoint edges, two-edge path plus edge, three-edge path, or three-edge star. In the mixed case the two-edge L fragment is adjacent or disjoint (fix its R edge as {6,7}). Enumerate the remaining four three-edge subsets of K6, excluding triangles and requiring disjointness and connectivity of each pair union, including the fixed menu/fragment.

Ordered by the two mixed types then the four pure types, the exact number of unordered quadruples is 84,1660,2888,930,244,0. We deliberately do not restrict the total A/B/C shapes here; allowing all shapes makes the exclusion stronger. The retained core signature is just the five support masks and the unused L edge when mixed. This loses no information needed by the following relaxed test: it depends only on literal support unions and on which physical edges remain free, NOT on the core's internal tree shapes. There are exactly222 distinct mixed signatures and335 pure signatures.

## 3. Clean-menu test

For each signature, take every support S⊂[12] of size4,5,6 with |S∪U_i|=7 for all five core supports. Generate all three-edge subsets on S using only unused physical edges: outside L freely, except the single occupied R edge in the mixed case; inside L only the single leftover edge in the mixed case and none in the pure case. Require the generated triple to cover exactly S (automatically a forest when |S|≥4). This gives a superset of actual clean menus, because it does not yet test connectedness of their union with U. Build the compatibility graph of these candidates with adjacency when edges are disjoint and the two support unions have size7. If five clean menus exist, there must be a clique of size5.

Exhaustive increasing-index clique recursion gives:
| core signature | max0 | max1 | max2 | max3 | max4 | max≥5 |
|---|---:|---:|---:|---:|---:|---:|
| mixed |63|118|32|9|0|0|
| pure |299|35|0|0|1|0|

Thus even the relaxed bank cannot fit the five clean menus. This excludes (5,3) entirely. In particular merely checking support unions would not suffice, as some mixed signatures do admit a five-support clique; the actual free-edge budget removes it. No unrestricted #151 claim. Next full profiles (5,2,2), (4,4), (4,3,2), (4,2,2,2), (3,3,3), (3,3,2,2).

## Exact self-contained replay (integer masks)
```js
let L=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)L.push([i,j]);let pc=x=>{let r=0;while(x){x&=x-1;r++}return r};
let support=m=>L.reduce((s,[a,b],i)=>m>>i&1?s|1<<a|1<<b:s,0);
function connected(m){let s=1;for(let t=0;t<6;t++)for(let i=0;i<15;i++)if(m>>i&1){let [u,v]=L[i];if(s>>u&1||s>>v&1)s|=1<<u|1<<v}return s===63}
let trees=[];for(let m=0;m<1<<15;m++)if(pc(m)===3&&pc(support(m))>=4)trees.push({m,s:support(m)});
let mixed=[[[0,1],[0,2]],[[0,1],[2,3]]],pure=[[[0,1],[2,3],[4,5]],[[0,1],[1,2],[3,4]],[[0,1],[1,2],[2,3]],[[0,1],[0,2],[0,3]]];
let cm=new Map(),cp=new Map(),counts=[];
for(let shape of [...mixed,...pure]){
 let isMixed=shape.length===2,f=shape.reduce((m,e)=>m|1<<L.findIndex(x=>x.join()===e.join()),0);
 let t=trees.filter(x=>!(x.m&f)&&connected(x.m|f));
 let adj=t.map((x,i)=>t.map((y,j)=>j>i&&!(x.m&y.m)&&connected(x.m|y.m)?j:-1).filter(j=>j>=0));let ct=0;
 for(let i=0;i<t.length;i++)for(let j of adj[i])for(let k of adj[j])if(adj[i].includes(k))for(let l of adj[k])if(adj[i].includes(l)&&adj[j].includes(l)){
 let ms=[t[i],t[j],t[k],t[l]],s=ms.map(x=>x.s),free=32767^(f|ms.reduce((a,x)=>a|x.m,0));
 s.push(support(f)|(isMixed?192:0));s.sort((a,b)=>a-b);
 let key=[isMixed?free:0,...s].join();(isMixed?cm:cp).set(key,{s,free,isMixed});ct++;
 }counts.push(ct);
}
if(counts.join()!=="84,1660,2888,930,244,0"||cm.size!==222||cp.size!==335)throw Error("initial census");
let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)E.push({s:1<<i|1<<j,m:1n<<BigInt(i*12+j)});
let all=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)>=4&&pc(x)<=6),stats=[{},{}];
for(let c of [...cm.values(),...cp.values()]){
 let vs=all.filter(x=>c.s.every(a=>pc(x|a)===7));
 let freeMask=c.isMixed?support(c.free):0;
 let allowed=E.filter(x=>((x.s&63)!==x.s||x.s===freeMask)&&(!c.isMixed||x.s!==192));
 let V=[];for(let s of vs){let eg=allowed.filter(x=>(x.s&s)===x.s);for(let i=0;i<eg.length;i++)for(let j=i+1;j<eg.length;j++)for(let k=j+1;k<eg.length;k++)if((eg[i].s|eg[j].s|eg[k].s)===s)V.push({s,m:eg[i].m|eg[j].m|eg[k].m});}
 let adj=V.map((x,i)=>V.map((y,j)=>j>i&&pc(x.s|y.s)===7&&!(x.m&y.m)?j:-1).filter(j=>j>=0)),max=0;
 function f(S,rest){if(S.length>max)max=S.length;if(max>=5)throw Error("five clean menus");while(rest.length){let j=rest.shift();f([...S,j],rest.filter(k=>adj[j].includes(k)));}}
 f([],V.map((_,i)=>i));let p=stats[c.isMixed?0:1];p[max]=(p[max]??0)+1;
}
if(JSON.stringify(stats)!=='[{"0":63,"1":118,"2":32,"3":9},{"0":299,"1":35,"4":1}]')throw Error("final histogram");
```

Archive links: [named bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [shared endpoint budget](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4), [normalized cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3). The [pure Johnson two-coordinate chart](https://github.com/eliottcassidy2000/each-problem/commit/b7d7b800ff3133c661d384f907a89df15f0830a6) motivates counting exact named support restrictions before physical edge feasibility.