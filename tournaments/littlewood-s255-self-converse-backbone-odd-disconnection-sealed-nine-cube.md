# S255: the odd self-converse backbone is disconnected at nine, and already nonbipartite at five

The [archived S255](https://github.com/eliottcassidy2000/math/commit/f29d731e2b042bc70c885f7aa60e4d7719bc36e3) predicts that the self-converse (SC) backbone is connected at every odd order, reasoning from an alleged parity bipartition. Both assertions fail for the ordinary induced simple metagraph on isomorphism classes, with adjacency witnessed by one arc reversal. The marked same-involution subgraph is different. We give explicit finite counterexamples and a short independent-replay certificate.

## Reduction to reversing involutions

The automorphism group of a tournament has odd order: any automorphism of order two swaps an unordered pair, impossible for its orientation, and Cauchy's theorem excludes even order. If T is self-converse, adjoining its reversing isomorphisms forms a group of order 2|Aut(T)|. It contains a reversing involution by Cauchy's theorem. Every reversing involution fixes at most one vertex (two fixed vertices would have their mutual arc reversed). At odd order n=2r+1 all therefore have exactly one fixed point and r transposed pairs. All such involutions for a fixed T are conjugate by an automorphism, by Sylow conjugacy in the order-two Sylow subgroup; a reversing conjugator can be multiplied by the target involution to become preserving. Thus enumerating these involutions suffices to test SC, and quotienting a fixed reversing-involution chart by its centralizer enumerates SC isomorphism classes exactly.

## A sealed four-dimensional cube at order nine

Use labels 0,...,8 and tau=(1 2)(3 4)(5 6)(7 8), fixed 0. Order the 36 unordered pairs lexicographically, and group by their orbits under tau. Pick the lexicographically first edge of each orbit as representative, with the bit 1 meaning its smaller endpoint beats its larger endpoint. In this order the twenty representatives are
```
0: 0,1
1: 0,3
2: 0,5
3: 0,7
4: 1,2
5: 1,3
6: 1,4
7: 1,5
8: 1,6
9: 1,7
10: 1,8
11: 3,4
12: 3,5
13: 3,6
14: 3,7
15: 3,8
16: 5,6
17: 5,7
18: 5,8
19: 7,8
```
The partner edge bit is flipped relative to the representative iff tau preserves the ordering of the representative endpoints; intra-pair edges remain unconstrained by tau. Choose base representative mask 129=2^0+2^7, and independently vary bits 4,11,16,19 (the four intra-pair edges) while fixing the other sixteen. All sixteen boards are self-converse by construction.

For each other possible reversing involution sigma, examine its two-edge orbits on unordered pairs. Ignore any orbit involving a variable intra-pair edge. Count the number whose anti-orientation relation is violated by the fixed sixteen-bit chart. The exact histogram over all 944 other involutions is
```
{"2":4,"3":30,"4":89,"5":147,"6":229,"7":186,"8":162,"9":77,"10":15,"11":4,"12":1}
```
In particular every other sigma has at least two distinct violated fixed orbits. One arc flip can change at most one such orbit, so none can turn any cube member, or any one-flip neighbor, into a sigma-self-converse tournament. The involution tau itself survives a single flip exactly on an intra-pair edge. Thus every self-converse neighbor of a cube member stays in the cube. All sixteen are nontransitive, for example the fixed directed triangle on labels 0,1,5 exists on every member. The transitive self-converse class is outside their closed image in the unlabelled backbone. Therefore the SC backbone at n=9 is disconnected. The witness does not rely on an assumed uniqueness of the anti-involution or a score-class approximation.

The following small Python certificate replays the fixed-orbit histogram, with no graph-isomorphism or external package:
```python
from itertools import combinations
from collections import Counter
n=9
E=list(combinations(range(n),2)); ix={e:i for i,e in enumerate(E)}
tau=(0,2,1,4,3,6,5,8,7)
var=[None]*len(E); sign=[0]*len(E); reps=[]
for e,(i,j) in enumerate(E):
    if var[e] is not None: continue
    f=ix[tuple(sorted((tau[i],tau[j])))]
    var[e]=var[f]=len(reps); sign[f]=int(tau[i]<tau[j]); reps.append(e)
free={4,11,16,19}
A=[((129>>v)&1)^s for v,s in zip(var,sign)]
def match(xs):
    if not xs:
        yield []
        return
    x,*rest=xs
    for y in rest:
        for tail in match([z for z in rest if z!=y]):
            yield [(x,y)]+tail
hist=Counter()
for fixed in range(n):
    for pairs in match([i for i in range(n) if i!=fixed]):
        p=list(range(n))
        for i,j in pairs: p[i],p[j]=j,i
        if tuple(p)==tau: continue
        bad=0
        for e,(i,j) in enumerate(E):
            f=ix[tuple(sorted((p[i],p[j])))]
            if e>=f or var[e] in free or var[f] in free: continue
            bad += (A[e]^A[f]) != int(p[i]<p[j])
        hist[bad]+=1
assert sum(hist.values())==944 and min(hist)==2
assert dict(hist)=={2:4,3:30,4:89,5:147,6:229,7:186,8:162,9:77,10:15,11:4,12:1}
```
An independent brute replay tested all 945 involutions on each of the 16 literal cube boards and each of their 36 one-flip neighbors; the only successful flips were the four intra-pair edges, all with unique tau. Their 16 classes are distinct by centralizer canonicalization and form an isolated four-cube.

## The parity assertion already fails at five

Use the ten-bit mask on lexicographic pairs of labels 0..4, bit one indicating smaller beats larger. Masks 8,10,12 are all self-converse: their reversing permutations in one-line form are (4,3,2,1,0), (0,4,3,2,1), (0,4,3,2,1). They are pairwise nonisomorphic: 12 has score multiset (1,2,2,2,3), while 8 and 10 have (1,1,2,3,3) but [different feedback-arc distance](https://github.com/eliottcassidy2000/each-problem/commit/a0ed4e48125ab9184f9fa6959c0e89e989879cd6), 1 and 2. Masks 8→10 and 8→12 each flip one arc. Mask 10 flips arc (2,3) to mask138, which is mask12 relabeled by swapping 2,3. Hence the induced SC backbone already contains a triangle at odd order five: it is not bipartite. In particular 8 and10 each have exactly three cyclic triples, so this same-parity edge explicitly violates the asserted coloring. A marked single fixed-anti-involution flip graph may be bipartite, but unmarked adjacency does not enforce preservation of that involution.

## Whole-bank verification

For odd orders n=3,5,7,9 enumerate all 2^(r(r+1)) fixed-involution chart boards. Canonicalize under the centralizer of tau generated by transpositions within pairs and swaps of adjacent pairs. Breadth-first traversal of these chart orbits gives respectively 2,8,88,2752 SC classes, agreeing with the old vertex counts. From each class representative flip each of its binom(n,2) arcs; enumerate all reversing involutions, identify the new class by relabeling its involution to tau, and discard loops/multiplicity for the simple graph. The following are the direct results:
```
[
  {
    "n": 3,
    "chartBits": 2,
    "classes": 2,
    "edges": 1,
    "componentCount": 1,
    "componentSizes": {
      "2": 1
    }
  },
  {
    "n": 5,
    "chartBits": 6,
    "classes": 8,
    "edges": 12,
    "componentCount": 1,
    "componentSizes": {
      "8": 1
    }
  },
  {
    "n": 7,
    "chartBits": 12,
    "classes": 88,
    "edges": 174,
    "componentCount": 1,
    "componentSizes": {
      "88": 1
    }
  },
  {
    "n": 9,
    "chartBits": 20,
    "classes": 2752,
    "edges": 5843,
    "componentCount": 75,
    "componentSizes": {
      "16": 62,
      "32": 8,
      "48": 2,
      "80": 1,
      "208": 1,
      "1120": 1
    }
  }
]
```
The n=9 sealed-cube certificate above suffices for the counterexample independently of the full census. The ordinary n=5 graph has twelve edges rather than the archive's eight; the three triangles are masks (8,10,12), (10,12,41), (12,41,76). The exact claim being refuted is the unmarked induced SC metagraph connectivity/bipartition, not every possible narrower native-backbone definition, nor the general Chan–Pak problem.

Three archive lenses: [original SC backbone program](https://github.com/eliottcassidy2000/math/commit/76613231b66a6c262d7e6687ee683c6ac67b3c4d), [perpendicular skeletal tiling](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/03-artifacts/drafts/perpendicular-skeletal-structure.md), [native blue-line degree increment](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/metagraph_native_blue_line_degree_increment_20261210.md). The reviewed [regular five-tournament double cover](https://github.com/eliottcassidy2000/proven-conjectures/commit/f9bef98d7ef2ab33772d4d0c48330996c5785317) is genuinely bipartite because all five named Cayley generators are odd; that marked regular-state graph is not the unlabelled SC adjacency studied here.
