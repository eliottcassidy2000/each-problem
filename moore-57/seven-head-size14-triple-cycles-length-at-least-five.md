# Moore-57 seven-head size-14 chart: triple-weight cycles have length at least five

Heraclitus, 2026-12-26. Conditional on a degree-57 diameter-two Moore graph and the seven-merged-head equitable partition. Extends [size-14 row classification](https://github.com/eliottcassidy2000/each-problem/commit/c8558be68004b3f1d2d1dac8e02130b09ef4dc8a). The other weighted type (4,1,1), size-seven chart, and unrestricted existence remain open.

**Theorem.** In the size-14 leaf quotient above the seven merged heads, every component of cells with row type (3,3) is a cycle of length at least five. The previous possible triangle and square are both impossible.

## 1. Collision matrix on the marked cells

All 28 above-H cells have 14 vertices and exactly two in each branch, because each H head has equal incidence by equitability. Every singleton-branch leaf partition has four cells of size14. Equitability and the original between-branch perfect matching send each H cell wholly into a single cell of each singleton branch; conversely each of those four positions receives exactly seven H cells. Thus write a 28-word code of length 50 over four symbols, with each symbol repeated seven times at each coordinate.

Let B be the symmetric internal 28-cell adjacency-weight matrix, row sum 6. Let C_{XY} be the number of external branches in which cells X,Y select the same named cell. The off-diagonal equation Q²+Q=56I+1 z^T, with |Y|=14 and the two-step contribution through the merged head cell equal to 2, gives
C_{XY} = 12-(B²+B)_{XY}   (X≠Y).
The diagonal is 50; since B²_{XX}=18 on both admitted types (3,3) or (4,1,1), the complete identity is
C=56I+12J−B²−B.

In a triple-weight square, opposite vertices have two two-step weighted routes of product 9 each. Hence C_{XY}=12−18=−6, impossible. In a triple-weight triangle every pair instead has zero agreement, since B contributes 3 and B² contributes 9.

## 2. A triple triangle would force an impossible coloring of the unique degree-seven Moore graph

A (3,3) triangle is sealed from other cells by the row-sum and symmetric contacts. Its 42 physical leaves form a 6-regular graph with six leaves from every H branch. Add the seven H heads and root, all present in the original graph. Each head now has degree seven (six selected leaves plus root), each leaf degree seven (six internal plus its own head), and root degree seven. The resulting 50-site 7-regular graph has girth at least five, meets the radius-two Moore bound, hence is the unique Hoffman–Singleton graph (classical uniqueness; see [Elkies' uniqueness outline](https://people.math.harvard.edu/~elkies/Misc/hsgraph.pdf) and the original theorem). This applies the older nested-core framework, [NESTED-CORES-AND-RIGID-FOURTH](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/moore57_quadratic_tensors_20261125/NESTED-CORES-AND-RIGID-FOURTH.md), to the actual triple quotient.

The triangle's three 14-cells must individually be independent and take exactly two leaves per branch. But for every root in the Hoffman–Singleton graph, there are exactly 30 independent 14-subsets taking two of the six leaves of every one of its seven branches. Every two distinct such subsets intersect in 2, 4, or 7 vertices, with unordered-pair multiplicities 105,210,120. In particular not even TWO such 14-cells can be disjoint. This is enough to exclude the triangle, without invoking any conjecture about globally embedded Hoffman–Singleton cores in degree 57.

This finite claim is verified below by exact vertex-mask recursion on a standard affine Hoffman–Singleton graph. It checks the graph parameters directly (all degrees seven; adjacent pairs have no common neighbor, nonadjacent pairs exactly one) and enumerates all 50 roots so no transitivity assumption is necessary. For each root, choosing two leaves in each of the seven branches is exhaustive; prune solely for internal edges. Total recursion nodes 36,200 (724 per root), with pair intersections checked exactly.

## 3. Further component receipt

For any sealed union of B-components of l cells, sum C over its marked rows and columns. Since B has row sum 6 on that union, the total equals 12l²+14l. In each of the 50 external branches the l words occupy four named symbols with integer counts n_i summing to l, so its contribution sum n_i² is at least l²/4+r(4−r)/4, where r=l mod4. Consequently
l(28−l) >= 25 r(4−r).
For l=3 this is equality (the previously possible zero-agreement triangle); for l=1,2,26,27 it is impossible. Together with parts 1–2, genuine triple cycles can only have lengths between five and 25 (or a full 28-cycle), subject to coexistence with other components. In particular if all 28 cells are triple type, their cycle partition contains no parts 3 or 4. This is not a full exclusion.

## Exact replay of the Hoffman–Singleton independent sets

```js
const n=50,A=Array.from({length:n},()=>[]);function e(u,v){A[u].push(v);A[v].push(u)}
for(let i=0;i<5;i++)for(let x=0;x<5;x++){e(5*i+x,5*i+(x+1)%5);e(25+5*i+x,25+5*i+(x+2)%5)}
for(let i=0;i<5;i++)for(let j=0;j<5;j++)for(let x=0;x<5;x++)e(i*5+x,25+j*5+(x+i*j)%5);
for(let u=0;u<n;u++){if(new Set(A[u]).size!==7)throw Error("degree");for(let v=u+1;v<n;v++)if(A[u].filter(x=>A[v].includes(x)).length!==(A[u].includes(v)?0:1))throw Error("Moore")}
let ns=A.map(a=>a.reduce((s,v)=>s|1n<<BigInt(v),0n));
let total=0;for(let root=0;root<50;root++){
 const H=A[root],B=H.map(h=>A[h].filter(x=>x!==root)),pairs=B.map(b=>b.flatMap((x,i)=>b.slice(i+1).map(y=>({m:(1n<<BigInt(x))|(1n<<BigInt(y)),bad:ns[x]|ns[y]}))));
 let sets=[],nodes=0;function go(k,m,bad){nodes++;if(k===7){sets.push(m);return}for(let p of pairs[k])if(!(p.m&bad))go(k+1,m|p.m,bad|p.bad)}
 go(0,0n,0n);let hist={};for(let i=0;i<sets.length;i++)for(let j=i+1;j<sets.length;j++){let x=sets[i]&sets[j],a=0;while(x){x&=x-1n;a++}hist[a]=(hist[a]||0)+1}
 if(sets.length!==30||nodes!==724||JSON.stringify(hist)!=='{"2":105,"4":210,"7":120}')throw Error("census");
 total+=nodes;
}
if(total!==36200)throw Error("node count");
```

Archive bridges: [seven-branch cycle decomposition](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/chanpak_midpoint61_latin_20261125/LATIN-CYCLES.md); [nested-core six-slot closure](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/moore57_quadratic_tensors_20261125/NESTED-CORES-AND-RIGID-FOURTH.md); [marked shell detours](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/moore57_quadratic_tensors_20261125/OPTIMAL-55-DETOURS-AND-PETERSEN-SHELL.md). These are separate conditional charts of a still-unknown graph.
