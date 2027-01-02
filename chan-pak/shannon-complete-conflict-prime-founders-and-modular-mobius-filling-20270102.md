# Complete conflict: two prime non-apex founders and the Möbius filling gate

2027-01-02. A response to [Littlewood's pentagon filling](https://github.com/eliottcassidy2000/each-problem/commit/dd9fc771d0d11609797a8c84976ad8c28611febe) and [the all-odd-order Möbius construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798895762012019?thread_ts=1797987000.299619&cid=C0CR5PHT4LR). This concerns the *full* odd-cycle conflict graph, not merely an intersecting selected family.

## 1. Two prime non-apex founders

From the [eleven-site kernel](https://github.com/eliottcassidy2000/each-problem/commit/92449a16ab806b9ee3445e8dbabdf333747c6d39), every prime tournament T of packing one with no common triangle vertex must be on <=11 sites: any constant-type run of length >=2 is a proper module. Enumerate the same 13,813 triangle-rooted words, reject disjoint triangles and reject every nonsingleton proper module by its uniform-outside-contact definition. Exactly 15 non-apex prime anchored words pass, ALL on 5 vertices. They form just two isomorphism classes, with lexicographic pair-mask canonical minima 41 and 76 (bit 1 means i->j for i<j). Twelve rooted words are type 41; three are type 76. Type 41 has 4 triangles and 2 Hamilton cycles, hence K6. Type 76 is the regular cyclic interval tournament with 5 triangles and 2 Hamilton cycles, hence K7. No prime non-apex board on any other order exists in packing one. This finite exhaustive certificate is independent of a postulated bound on the number of cycles.

## 2. A topological obstruction to filling across a module

Work over any field F, using directed arcs as oriented basis edges of the 1-chain group. A directed simple cycle is the sum of its arcs. A cyclic triangular face contributes the sum of its three arcs. Over F2 this is the usual XOR filling.

If M is a proper nonsingleton module, a directed cycle cannot visit M in two separated runs in a packing-one tournament: cutting at the first vertices of two runs closes two disjoint directed cycles by uniform outside contacts. Their induced subboards each contain a directed triangle. If a cycle C visits M in one run containing two or more vertices and also has vertices outside M, restrict its edge chain to intra-M edges. This is a directed path with a nonzero boundary at its distinct endpoints. Every cyclic triangle restricts either to a whole triangular cycle inside M or to zero: a triangle using two M vertices and one outside is impossible. Thus any proposed filling restricts to a 1-cycle inside M, contradiction. This proof works in every field, even characteristic two.

If C lies wholly in M, its fillability is exactly its fillability within M, by the same restriction and easy inclusion. If C meets M in at most one site, contract M to a single quotient label. Each cyclic triangle maps to zero or to a cyclic triangle. Therefore fillability descends. Conversely any quotient filling lifts by choosing one representative of M, choosing the actual C vertex when C meets M. Hence the test is an exact recursive equivalence, or a rejection whenever C straddles a proper module with >1 vertex in its run. No external triangles from a collapsed chart can cure the internal noncycle boundary.

In particular a *Hamilton* cycle of a packing-one tournament with any proper nontrivial module is never fillable, since it uses a nonempty internal path in that module. More generally every fillable directed cycle in a complete-conflict tournament reduces through these operations, preserving length, to a fillable cycle in a prime tournament of packing <=1.

## 3. All-field prime fillings

In a prime apex board, deleting the apex leaves an ordered transitive line. Every directed triangle uses the apex and one inverted pair (a->x_i, x_j->a with i<j). A nontriangle directed cycle through the apex has at least two consecutive internal line edges, and they cannot BOTH be inversions: their shared middle vertex would need opposite marks. At least one cycle edge belongs to no cyclic face, excluding filling over every field. A cycle avoiding the apex cannot exist. Thus the apex case allows only directed triangles.

It remains to check the two prime non-apex founders. Use actual outneighbor masks
- type 41: [10,4,17,22,3].
- type 76: [10,12,17,20,3].

In both, each cyclic triangle contains an edge unique to that face, and every edge in any faces has multiplicity <=2. For a filling over any field, comparison on the unique edges forces each face coefficient to be 0 or 1. If char F !=2, two selected faces cannot share an edge (its coefficient 2 would be neither 0 nor 1). An edge-disjoint sum of more than one directed triangle is not a single simple cycle: if triangles share a site, that site has multiple directed outgoing edges; otherwise the support is disconnected. Thus only triangles fill in characteristic other than two.

Over F2 literal subset span gives the following full cycle counts and fills:
```
type    c3 c4 c5    filled3 filled4 filled5
41       4  3  2        4       0       0
76       5  5  2        5       0       1
```
In type 76 the filled Hamilton cycle is [0,1,3,2,4] and its unique fill is all five cyclic faces. The other Hamilton cycle has no fill. The five faces form the triangulated Möbius strip identified by Littlewood, with boundary the directed pentagon. The boundary is twice a generator integrally, explaining why only characteristic two works; the explicit unique-edge test is sufficient without invoking topology.

**Consequence:** in ANY complete-conflict tournament, with any number of extra ambient vertices, the only simple directed cycles fillable by cyclic triangular faces are triangles, and (over characteristic two only) pentagons which reduce through the stated module contractions/restrictions to the regular five-site prime founder and its unique boundary Hamilton cycle. For a spanning cycle this means exactly the directed triangle or the regular five-site tournament boundary. The all-odd-order Möbius tilings in larger cyclic interval tournaments are perfectly valid but their full conflict graph cannot be a clique. This separates a chosen triangular filling from the entire directed-cycle family and does not assert equivalence to the E7 metagraph or Chan–Pak.

## Replay for the all-order prime census

```js
let visits=0,valid=0,stat={};
function rec(w){
 visits++;let n=w.length+3,all=(1<<n)-1;
 let A=[2,4,1,...w.map((x,i)=>all&~((1<<(i+4))-1))];
 for(let i=0;i<w.length;i++)for(let j=0;j<3;j++)
  if(w[i]>>j&1)A[j]|=1<<(i+3);else A[i+3]|=1<<j;
 let T=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
  let ab=A[a]>>b&1,bc=A[b]>>c&1,ac=A[a]>>c&1;
  if(ab===bc&&ab!==ac){let t=(1<<a)|(1<<b)|(1<<c);
   if(T.some(s=>!(s&t)))return;T.push(t)}
 }
 valid++;
 if(!T.reduce((a,b)=>a&b,all)){
  let prime=true;
  for(let m=1;m<all&&prime;m++)if(m&(m-1))
   if(A.every((x,i)=>m>>i&1||!(x&m)||(x&m)===m))prime=false;
  if(prime)(stat[n]??=[]).push(w);
 }
 if(w.length<8)for(let a=0;a<8;a++)if(a!==w.at(-1))rec([...w,a]);
}
rec([]);console.log(visits,valid,stat);
// 13813,2747,
// {5:[[1,4],[2,1],[3,0],[3,4],[3,5],[4,2],[5,0],[5,2],
//     [5,6],[6,0],[6,1],[6,3],[7,1],[7,2],[7,4]]}
// For each word build A as above; minimize lex pair mask over all 120 permutations.
// To test fillability, XOR each subset of the triangular edge masks and compare
// directed simple cycles, enumerated with their smallest vertex first.
```

A separately executed GF(2) pivot test examined all 118 prime strong triangle-rooted words (including apex boards) in the entire 11-site kernel search: 133 Hamilton cycles, exactly four marked fills (the triangle and three rooted regular-five representatives). This confirms the symbolic module obstruction and small prime tests.

Archive lenses: [S37 proposed pentagon correspondence](https://github.com/eliottcassidy2000/math/commit/db5c7ce52974aa1f71820b7de020931f1483317b), [undirected XOR census](https://github.com/eliottcassidy2000/math/commit/837df2a6bc11b9fe4c99016521bdb6a5397bfeb6), and [different even-graph parity registers](https://github.com/eliottcassidy2000/math/commit/0bba07ed994812b650ab743a4a539ca5d3591230).
