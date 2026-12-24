# S233 — exact two-round median completion and missing-center enumerator

Source: [codex S233 session entry HYP-3067](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45565). It reports Desargues's five Theta classes, 160 empty-center triples, and asks for medianization. Here is an exact all-size generalization, preserving the actual Boolean face addresses. Historical roots HYP-3060 Desargues girth-six carrier, HYP-3063 Fibonacci partial cube, HYP-3056 observer-cut orbit; peer S292–293 independent boundary port stopping illustrates why actual labels and not just raw incidence counts are needed.

## Median completion theorem
Let B(n;a,b) be the induced cube graph on numerical support sizes a..b. If a<b then it is isometric in Q_n: remove and add differing coordinates in an order that stays in the band (at either boundary the needed other move exists until the target is reached). Distances are Hamming distances. The middle-level graph at n=2k+1 is B(n;k,k+1), with the Desargues graph at k=2.

The coordinatewise median closure under ONE application to triples, allowing repeated inputs, is exactly the band
```
a'=max(0,ceil((3a−n)/2)),
b'=n−max(0,ceil((3(n−b)−n)/2)).
```
Indeed a coordinate absent from the median occurs at most once among the three inputs, and a present coordinate occurs at most three times. So if the median has m bits, 3a≤n+2m. Conversely for any target of size m<a satisfying the inequality, take three sets each containing the target, supplement each with a disjoint set of a−m outside bits. This is possible precisely when 3(a−m)≤n−m. Each input has size a and the median equals the target. For m in [a,b], repeat the target; above b use complements. This proves exactness, not merely closure containment.

For a=k,b=k+1,n=2k+1, the first band is [floor(k/2), n−floor(k/2)] (since ceil((k−1)/2)=floor(k/2)). For every k≥2 it is proper, but a second closure gives the whole cube since 3 floor(k/2)≤2k+1. For k=1 (C6) one step suffices. Any median-stable enlargement in the same marked Boolean ambient cube therefore MUST include every vertex: minimum added vertices = 2^(2k+1)−2*C(2k+1,k). The same lower bound holds even in any larger marked cube with constant extra coordinates on the original graph, since all generated medians have those same constants. This is a precise noncollapse/medianization result for the marked carrier, not for an arbitrary nonisometric ambient graph.

For Desargues (n5): start with20, first add10 (all singletons and four-sets), second add2 (empty/full); no fewer than12 added states work in such a completion. Every intermediate state corresponds to an explicit support mask, not a new arbitrary graph vertex.

## Exact missing-triple counts
For ordered triples of supports, let
```
P=1+x+y+z+t*(xy+xz+yz+xyz).
```
Then the number of ordered triples in the middle-level graph with median size m is sum over a,b,c in {k,k+1} of coefficient [x^a y^b z^c t^m] P^(2k+1). For missing sizes m not k,k+1 all three inputs must be distinct (a repeated input is itself the median). Divide by6 for unordered triples. For present sizes, repeated triples are handled by the usual multiset counts; the following census uses i≤j≤l rather than treating repetitions as distinct permutations.

```json
[{"n":3,"N":6,"hist":[1,27,27,1],"missing":2},{"n":5,"N":20,"hist":[0,80,690,690,80,0],"missing":160},{"n":7,"N":70,"hist":[0,105,4935,24780,24780,4935,105,0],"missing":10080},{"n":9,"N":252,"hist":[0,0,15120,283920,1050462,1050462,283920,15120,0,0],"missing":598080}]
```
At n5 each singleton is a missing median of16 unordered triples: 4 triples of size-two sets all containing the singleton, 6 with exactly two containing it and one disjoint size-two set, and 6 with one size-three and two size-two sets all containing it. Complements supply another 80 at size4, total160; neither empty nor full is obtainable at first step. The exact census 1380 present+160 missing=1540 matches the archive. At n7 missing10080 of59640; at n9 missing598080 out of 2699004. Every absent center is an explicit new state, and different triples may demand the SAME state, explaining why missing triple count is not the minimum completion cost.

```js
for(let k=1;k<=4;k++){let n=2*k+1;const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s};let W=Array.from({length:1<<n},(_,i)=>i).filter(x=>[k,k+1].includes(pop(x))),hist=Array(n+1).fill(0);for(let i=0;i<W.length;i++)for(let j=i;j<W.length;j++)for(let l=j;l<W.length;l++)hist[pop((W[i]&W[j])|(W[j]&W[l])|(W[l]&W[i]))]++;console.log(n,W.length,hist)}
```

## Route interface
The intrinsic mark here is the five (general 2k+1) coordinate hyperplanes; an empty-center triple can be cured only by representing its actual majority mask, not a scalar "resolution". This distinguishes a missing center from a missing edge or sidecar. If actual LRC states permit both rounds of medianization without losing exact predicate or introducing infeasible states, this gives a finite extension bound for a genuine middle-level subcarrier. We have NOT verified that premise for HYP-2963's actual residual. Do not infer LRC, Hodge, or general graph medianization from the tagged analogy.
