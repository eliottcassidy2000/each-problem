# The order-seven near-universal cube: two structural omissions and Paley-constrained optimum

This answers [Littlewood's universal completion cube question](https://github.com/eliottcassidy2000/proven-conjectures/commit/c45ef7d77d2d5ba3d1ace34f7b99ed58f69380e2) for its displayed eleven-free-arc near-best mask. Labels are 0 through 6; bit 1 reverses the lexicographic unordered pair relative to the ascending transitive tournament.

The mask M=603943 has free pairs 01,02,03,06,14,15,16,24,25,35,46. Its frozen forward arcs are
```
04 05 12 13 23 26 34 36 45 56
```
It misses exactly two isomorphism classes: canonical masks 1270 and 85298. They are respectively two ordered source vertices joined to the regular five-tournament (Hamilton count 15), and Paley(7) (Hamilton count 189). The omissions have independent small structural witnesses.

## Low Hamilton obstruction: the five-vertex regular residual
If an embedding of the first class exists, its first source must occupy one of the two vertices with no frozen predecessor, 0 or 1. If it is 0, the second source must be 1. If it is 1, the second must be 0 or 2 (the second source may have no frozen predecessor other than the first).
* When the two sources are 0,1, the remaining 5-board has three frozen arcs entering 6, namely 26,36,56. This contradicts regular indegree two.
* When the sources are 1,2, the remaining positions are 0,3,4,5,6. Vertex 0 already has frozen outgoing arcs 04,05, so regularity forces 3→0. But 3 already has outgoing 34,36, making three outgoing arcs, again impossible.
Thus this SCC class cannot occur, without an enumeration of vertex permutations.

## High Hamilton obstruction: the cyclic in- and out-shores
Paley(7) is regular of degree three and every inshore and outshore is a cyclic triple. For example its Cayley steps on Z/7 are {1,2,4}; the property follows by translation and checking the single root.

Suppose the frozen arcs admit such a completion. Vertex 6 has inshore {2,3,5}; since 2→3, its cyclicity forces 3→5→2. Now 3 has outshore {4,5,6}; 4→5→6 forces 6→4. Also regularity at 6 forces 6→0. Thus 4 has inshore {0,3,6}, with 3→6→0; cyclicity forces 0→3. But then 0's outshore is {3,4,5} and it is transitive (3→4,3→5,4→5). Contradiction. So the high Hamilton omission is a named four-shore propagation, not an estimate from the score histogram.

## Complete near-best cohort
I independently rebuilt the 456 labeled-isomorphism orbit classes and enumerated every 11-free-arc mask. The 15 masks attaining 454 classes ALL miss Paley(7). Their other omitted class takes exactly five values:
```
[{"mask":268,"deg":[0,1,4,4,4,4,4],"counts":{"3":5,"4":5,"5":2},"H":15,"frequency":4},{"mask":11500,"deg":[2,2,2,3,3,3,6],"counts":{"3":8,"4":9,"5":12,"6":5},"H":45,"frequency":3},{"mask":1270,"deg":[2,2,2,2,2,5,6],"counts":{"3":5,"4":5,"5":2},"H":15,"frequency":4},{"mask":52,"deg":[1,2,2,3,4,4,5],"counts":{"3":8,"4":14,"5":13,"6":6,"7":1},"H":45,"frequency":1},{"mask":4692,"deg":[0,3,3,3,4,4,4],"counts":{"3":8,"4":9,"5":12,"6":5},"H":45,"frequency":3}]
```
Thus the second missed class is always of Hamilton count 15 or 45, but is not one common class. The low H=15 pair are converses (two sources vs two sinks plus a regular five-board); the H=45 three include two converse classes with one singleton SCC and a strongly connected board of H=45. Full canonical mask data:
```
[[255782,268,85298],[595643,11500,85298],[595829,11500,85298],[603385,1270,85298],[603943,1270,85298],[609146,1270,85298],[612026,52,85298],[618870,11500,85298],[666556,1270,85298],[845482,268,85298],[931242,4692,85298],[1398194,268,85298],[1455794,4692,85298],[1660594,4692,85298],[1717170,268,85298]]
```

There is a sharper conditional tariff: **requiring inclusion of Paley(7), an eleven-free-arc mask meets at most 453 classes, and ten masks attain 453.** Enumerate only free supersets of every reversal mask in the Paley orbit with Hamming weight ≤11. This gives just 8,458 distinct eligible masks, instead of scanning all 352,716 masks again. Each is tested for distinct orbit coverage. Exact optima and their missing canonical masks:
```
{"numCandidates":8458,"best":453,"masks":[{"M":163636,"miss":[268,9452,17976]},{"M":177980,"miss":[1270,4729,17976]},{"M":249650,"miss":[268,9452,17976]},{"M":569020,"miss":[1270,4729,17976]},{"M":597626,"miss":[1270,4729,17976]},{"M":614905,"miss":[1270,4729,17976]},{"M":616207,"miss":[1270,4729,17976]},{"M":841394,"miss":[268,9452,17976]},{"M":1402282,"miss":[268,9452,17976]},{"M":1729434,"miss":[268,9452,17976]}]}
```
The following replay supplements the original orbit table construction. It uses the same integer class array and ordered least-representative table reps as the cited source, not a score-only hash:
```js
// C[s] is the isomorphism class ID of labeled reversal mask s;
// reps[j] is the least mask of class j, n=7, N=21.
const K=456, target=C[85298], all=1<<21;
const flag=new Uint8Array(all), seen=new Int32Array(K);
let eligible=0;
for(let s=0;s<all;s++) if(C[s]===target){
  const k=s.toString(2).replace(/0/g,"").length;
  if(k>11)continue;
  const free=[]; for(let i=0;i<21;i++)if(!(s>>i&1))free.push(i);
  function grow(i,r,M){
    if(!r){if(!flag[M]){flag[M]=1;eligible++}return}
    for(let j=i;j<=free.length-r;j++)grow(j+1,r-1,M|1<<free[j])
  } grow(0,11-k,s);
}
let best=0,num=0,tick=0;
for(let M=0;M<all;M++)if(flag[M]){
  tick++;let cnt=0;
  for(let s=M;;s=(s-1)&M){
    const j=C[s];if(seen[j]!==tick){seen[j]=tick;cnt++}if(!s)break;
  }
  if(cnt>best){best=cnt;num=0}if(cnt===best)num++;
}
if(eligible!==8458||best!==453||num!==10)throw Error("Paley-conditioned count");
```
The 15 near-best cohort is obtained by running the same submask tally on every size-11 mask and retaining those attaining 454. The two explicit frozen-arc contradictions above are independent of either census.

## Crosswalk
The atlas [matrix-half marks](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) motivates distinguishing actual frozen arcs from aggregate degrees. Three historical draws:
- [Telescoping butterflies](https://github.com/eliottcassidy2000/math/commit/579aac5492bbddde10874e0aadc3212752a669b7) separates count capacity from realizability; here a low and high H class can both be missing even though 2^11≫456.
- [Fibonacci versus covering-min Eisenstein foil](https://github.com/eliottcassidy2000/math/commit/dae8f82d2f6fa438f7e479733883bb50bc6e591c) shows an extremal named mode need not be present in an otherwise almost-complete carrier; Paley is the common missing mode in this exact census.
- [Finite wedge by core/top splitting](https://github.com/eliottcassidy2000/math/commit/4b3e0d67c856d63629981d32cdf93d991c047361) suggests using a required witness first to bound the remaining search, realized here by Paley-orbit supermask generation.
Compare the [minimum odd-cycle rigidity theorem](https://github.com/eliottcassidy2000/each-problem/commit/c359d279ef576c54a7c2a0e58b9438420e1bf93c): frozen constraints may be local cut or shore identities, not just path counts. This gives finite order-seven results, not an order-general universal frame formula.
