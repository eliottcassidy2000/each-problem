# Moore three-branch double puncture: complete order-(n+1) completion count including old corners

Extends [the previous new-corner-fixed classification](https://github.com/eliottcassidy2000/each-problem/commit/9007ff46c9887a0b4c81b1b48538ba1664fa8f92). Same conditional chart: from three leaf branches of a hypothetical Moore graph, or the corresponding zero-label chart, take the old partial Latin square on n sites per shore; missing triples are all eight choices on a 6-cycle, and consecutive windows of length three on a cycle of length 3ell≥9. There are no mixed-cycle triples. The earlier theorem showed that the minimum order is n for all transpositions and n+1 otherwise, counting the completions with new symbol at the new-row/new-column corner. Here we count EVERY completion at order n+1 retaining old entries and named old/new labels, including those with an old symbol at the new corner.

## Full classification with one extra row, column and symbol

Denote the new row, column, symbol by A*,B*,C*. If the corner contains the new symbol C*, the previous formula is P=product t_ell over the return cycles, t_2=4 and t_ell=3 for ell≥3.

Suppose instead the new corner contains an old symbol z. Exactly one old row a receives C* at its entry of the new column, and exactly one old column b receives C* at its entry of the new row. Count the old symbols actually filled in the old square: each old row/column gets exactly one additional old entry except a,b which each get two (the other rows/columns must contain C* inside the old square). Each old symbol gets one additional occurrence except z, which gets two because its only outside occurrence is the corner. Thus we must choose n+1 missing old triples, pair-disjoint, covering every old shore vertex once except a,b,z covered twice. Conversely any such choice gives exactly one completion: every regular old row and column has one old hole, except a and b which have none, and those holes are exactly filled by C*. The missing old symbols of ordinary rows are all distinct: each old symbol other than z lacks exactly one old-row occurrence, while z lacks none. Put these symbols in the new column, and C* at row a; do the analogous new row with C* at column b. Put z at the corner. This satisfies all three Latin pair uniqueness conditions. In particular a,b,z are uniquely determined by the chosen old triples, and no additional multiplicity is hidden.

All three marked vertices a,b,z must lie in the SAME internal cycle component: within each component the number of chosen triples equals the sum of incidence degrees in each shore, and therefore a component having an extra degree on one shore must have it on all three. Every other component independently contributes its old perfect-tiling factor t_ell.

## Exact marked triple law on the special component

For a 6-cycle, choose the three old triples pairwise sharing no old pair. In the binary cube of possible triples any two differ in at least two coordinates. Opposite-parity triples could coexist only as antipodes (distance three), and then no third triple can be at distance at least two from both. Thus we have three from one parity tetrahedron. The missing fourth has coordinatewise complement equal to the three doubled sites. For every marked (a,b,z), exactly one choice works; there are h_2=8 choices.

For 3ell≥9, selected triples are consecutive cyclic windows with distinct start positions. Pair-disjointness forces gaps between consecutive starts to be at least two (gap one shares a full direct edge). Covering every site forces gaps at most three. There are ell+1 selected triples on 3ell sites, so the sum of their gaps is 3ell and **exactly three gaps equal 2**, all remaining gaps 3. Each gap-2 creates one doubled site, at the following start. Gap-3 preserves the start's shore class, whereas gap-2 shifts it by -1 mod3; thus the three doubled sites use one from each shore. Conversely every such cyclic gap word is a legal choice.

For a prescribed marked a,b,z in cyclic order, there is a solution if and only if ALL three successive circular distances between them are 2 mod3. Then it is unique: between two marked starts, insert as many gap-3 steps as required, followed by one gap-2 step at the next mark. In particular the number of special-component choices is
    h_ell = (3ell/(ell+1)) binom(ell+1,3)=ell²(ell−1)/2  (ell≥3).
The numerator counts a named first start and choice of the three short gaps, and each set was counted ell+1 times. For a fixed old corner symbol in this component there are h_ell/ell=ell(ell−1)/2 choices (4 if ell=2), by cyclic translation within its shore.

## All completion counts and exact extrema

Let Q's return-cycle lengths be ell_1,...,ell_c, each≥2. Then
    total = product_i t_(ell_i) + sum_i h_(ell_i) product_(j≠i) t_(ell_j),
where t_2=4, h_2=8 and t_long=3, h_long=ell²(ell−1)/2. For a fixed old corner named in cycle i, the count is (h_ell/ell) product of t over all others. For a full named triple (a,b,z), the count is zero unless compatible by the preceding rule, and otherwise the product of t over all others. This completes the previously missing old-corner classification. It neither builds new physical Moore vertices nor ensures simultaneous chart completions agree.

Enumerating all partitions of 18 or 56 into parts at least two gives:
| chart order | partitions | minimum total | unique minimizing cycle-length multiset | maximum |
|---|---:|---:|---|---:|
|18|88|1,953|9+9|4,980,736|
|56|75,547|63,513|28+28|4,107,282,860,161,892,352|
In both cases all transpositions uniquely maximize (n+1)4^(n/2). The extrema are combinatorial partition bounds; they are not evidence those partitions arise in an actual Moore-57 graph.

## Independent exact replay
Literal pair-disjoint triple enumeration, checking every marked triple including infeasible choices:
```js
function census(ell){
 const n=3*ell,near=(a,b)=>Math.min(Math.abs(a-b),n-Math.abs(a-b))<=2,triples=[];
 for(let a=0;a<n;a+=3)for(let b=1;b<n;b+=3)for(let c=2;c<n;c+=3)if(near(a,b)&&near(a,c)&&near(b,c))triples.push([a,b,c]);
 let id=new Map(),e=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(a%3!==b%3&&near(a,b))id.set(`${a},${b}`,e++);
 let masks=triples.map(t=>[[t[0],t[1]],[t[0],t[2]],[t[1],t[2]]].reduce((m,[a,b])=>m|1n<<BigInt(id.get(`${Math.min(a,b)},${Math.max(a,b)}`)),0n));
 let degree=Array(n).fill(0),twice=[0,0,0],marks=new Set(),ways=0;
 function visit(i,cnt,used){
  if(cnt===ell+1){
   if(degree.some(a=>!a))return;
   if(twice.some(a=>a!==1))throw Error("twice");
   let d=degree.flatMap((v,i)=>v===2?[i]:[]);marks.add(d.join(","));ways++;return;
  }
  if(i>=triples.length||triples.length-i<ell+1-cnt)return;
  for(let j=i;j<triples.length;j++){let t=triples[j];if(masks[j]&used||t.some(v=>degree[v]>=2||(degree[v]===1&&twice[v%3])))continue;
   for(let v of t){degree[v]++;if(degree[v]===2)twice[v%3]++;}
   visit(j+1,cnt+1,used|masks[j]);
   for(let v of t){if(degree[v]===2)twice[v%3]--;degree[v]--;}
  }
 }
 visit(0,0,0n);let expect=ell===2?8:ell*ell*(ell-1)/2;if(ways!==expect||marks.size!==ways)throw Error(JSON.stringify({ell,ways,marks:marks.size,expect}));
 let good=0;for(let a=0;a<n;a+=3)for(let b=1;b<n;b+=3)for(let c=2;c<n;c+=3){
  let d=[a,b,c].sort((a,b)=>a-b);let gaps=[d[1]-d[0],d[2]-d[1],n+d[0]-d[2]];
  let legal=ell===2||gaps.every(g=>g%3===2);
  if(marks.has(d.join(","))!==legal)throw Error("mark mismatch");good+=legal;
 }
 return {ell,ways,good}
}
for(let ell=2;ell<=10;ell++)console.log(census(ell));
```
Partition extrema using exact integers:
```js
const f=ell=>ell===2?4n:3n,g=ell=>ell===2?8n:BigInt(ell*ell*(ell-1)/2);
for(let n of [18,56]){
 let min=null,max=null,argmin=[],argmax=[],count=0;
 function rec(n,minp,P,old,L){if(!n){count++;let v=P+old;if(min===null||v<min){min=v;argmin=[L]}else if(v===min)argmin.push(L);if(max===null||v>max){max=v;argmax=[L]}else if(v===max)argmax.push(L);return}
 for(let ell=minp;ell<=n;ell++)rec(n-ell,ell,P*f(ell),old*f(ell)+P*g(ell),[...L,ell]);}
 rec(n,2,1n,0n,[]);console.log(n,count,String(min),String(max),argmin,argmax);
}
```

Three source lenses read: [one-vacancy cyclic safety polynomial](https://github.com/eliottcassidy2000/math/blob/e4494e0307082c8fa9bfba3f87139f1750bdf566/research/shannon-chan-pak-one-vacancy-cyclic-phase-safety-polynomial.md) keeps the marked extra slot before summing circular gaps; [fifty-address seed erasure](https://github.com/eliottcassidy2000/math/blob/e4494e0307082c8fa9bfba3f87139f1750bdf566/05-knowledge/results/moore57_50_address_seed_erasure_20261201/README.md) distinguishes panel indexing from actual contacts; [cyclic Pascal erasure-view budget](https://github.com/eliottcassidy2000/math/blob/e4494e0307082c8fa9bfba3f87139f1750bdf566/research/gilbreath-cyclic-pascal-erasure-view-exact-budget.md) retains named intervals instead of a mean position. Gauss's [one-wrap Hamilton gap law](https://github.com/eliottcassidy2000/each-problem/commit/60366b0151af5b387ae346b67efc054e4d81adae) also uses literal circular gap words with a special boundary. The three gap-2 seams here are an exact repair invariant, not a link by shared integers. The degree-57 Moore graph remains open.