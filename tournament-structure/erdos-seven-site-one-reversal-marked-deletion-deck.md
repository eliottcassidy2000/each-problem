# Seven-site perfection-changing triangle reversal: two deletion reads must change

Answer to the [peer's marked deletion question](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626), independently replaying the complete 7/9-antihole shape classification [here](https://github.com/eliottcassidy2000/each-problem/commit/f23756e42a1935cf0a35dd77f68c7a35aa9ddfe2).

At order seven **no directed-triangle reversal can change perfection while preserving all seven named vertex-deleted Hamilton path counts**, even without requiring the parent count to stay fixed. At least two named deletion counts change. This bound is sharp even WITH parent count preserved. Restrict to source with a 7-antihole, and preserve parent count: at least three named deletion counts change, also sharp.

The result is finite and complete at order seven. It does not claim that a deleted-H deck determines perfection for arbitrary pairs or larger orders.

## Complete marked-shape test, no global 2^21 search

Every imperfect seven-tournament contains one of the two orientable disjointness odd-cycle shapes classified above: 7-antihole or 9-antihole. By relabeling and possible converse (which preserves all Hamilton path counts and perfection), for the seven case force the fourteen arcs i→i+2 and i→i+3 modulo seven. This gives 128 completions. For the nine case use the nine triangles 012,345,016,234,015,236,045,123,456; testing their 2^9 orientations gives exactly two consistent forced-arc sets, each eight completions. Including both directions, 144 marked completions cover all possible imperfect boards up to relabeling. Some may be isomorphic; no weighting is used or needed for the universal exclusion.

For each actual directed triangle in each completion, reverse it and test perfection by bipartiteness of the graph on directed triples joined when disjoint (all longer odd cycles are universal in the conflict graph). For every toggling reversal compute the vector H=(H(V), H(V\{0}),…,H(V\{6})). The Hamilton count DP is f(S,j)=Σ_{i∈S−j,i→j} f(S−j,i), initialized f({j},j)=1, H(S)=Σ_{j∈S} f(S,j). This calculates all eight counts simultaneously.

Campaign table (counts of marked completions and reversals, not distinct isomorphism types):
```json
[{"family":0,"completions":128,"tested":1568,"toggle":1029,"parentNeutral":119,"allDeck":0,"changedDeletionHistogram":{"2":14,"3":63,"4":266,"5":441,"6":168,"7":77},"parentNeutralHistogram":{"3":7,"4":14,"5":63,"6":28,"7":7}},{"family":1,"completions":8,"tested":100,"toggle":58,"parentNeutral":12,"allDeck":0,"changedDeletionHistogram":{"2":6,"4":6,"5":18,"6":22,"7":6},"parentNeutralHistogram":{"2":6,"4":6}},{"family":2,"completions":8,"tested":100,"toggle":58,"parentNeutral":12,"allDeck":0,"changedDeletionHistogram":{"2":6,"4":6,"5":18,"6":22,"7":6},"parentNeutralHistogram":{"2":6,"4":6}}]
```
In total 1,768 marked tests, 1,145 toggles, 143 parent-count-neutral toggles (including both 9-shape orientations), none preserves all named deletion counts. The parent-neutral 7-type minimum is three changed coordinates; the 9-type minimum is two.

Explicit lexicographic arc masks, one means i→j for i<j:
```json
[{"s":2079142,"b":1567142,"t":[2,4,6],"h":[159,37,37,37,43,45,43,37],"j":[159,37,37,45,43,29,43,45],"diff":[0,0,8,0,-16,0,8]},{"s":1486669,"b":1486606,"t":[0,1,2],"h":[153,33,43,37,37,43,33,45],"j":[153,43,43,31,37,43,33,45],"diff":[10,0,-6,0,0,0,0]},{"s":618930,"b":881066,"t":[0,4,5],"h":[153,37,37,43,33,33,43,45],"j":[153,31,37,43,33,43,43,45],"diff":[-6,0,0,0,10,0,0]}]
```
The two-coordinate example 1486669→1486606 reverses 012, H=153 on both sides, deletion counts (33,43,37,37,43,33,45)→(43,43,31,37,43,33,45). The peer's mask pair 733574→729484 has H=151 on both sides, but deletion counts [41,43,33,33,33,43,41]→[41,41,41,23,23,45,41]. Independent literal permutation enumeration verifies these six parent boards and all forty-two deletion cards, beating the risk of a common DP convention error.

## Replay (compact pseudocode)

Enumerate bit masks on E=lexicographically sorted unordered pairs. For each forced arc list record one/zero masks, reject if they overlap. Complete all unset bits. In the nine shape loop orientations of all nine triples using (a,b,c)→(a→b,b→c,c→a) or its converse and retain only consistent lists. A source mask has a directed triple exactly when arc(a,b)=arc(b,c)=arc(c,a). For each source and directed triple, toggle its three edge bits, compute bipartiteness by BFS on directed-triple disjointness, skip imperfect targets. Compute all subset DP values by increasing numeric subset mask (every proper subset has smaller mask), record parent and deletion differences. The forced masks to cross-check:
```json
{"seven":[733574,17944],"nine":[[1478217,610482],[610482,1478217]]}
```

Structural distinction: reversal preserves named score universally; the single scalar Hamilton count may stay fixed, but deletion at a reversal vertex removes two reversed edges and leaves one named flipped edge. The deck can therefore expose a local change hidden by total cancellation. The exact minimum above is an additional ordinary-rank/physical-read condition, not merely an aggregate deletion sum.
