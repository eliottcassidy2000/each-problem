# Transfer 1364 — neutral-profile graph is the exact marked invariant

Source https://github.com/eliottcassidy2000/math/commit/b4872e467fd42bcb59d0a9ae9c93473d60e7b9ad. The source's profile multiset (in the full labeled cube) is exactly encoded by one ordinary undirected graph, with an automorphism correction. For a tournament T define N(T) on the same vertex set, with an edge for each single arc whose reversal yields an isomorphic tournament. Let A=Aut(T), B=Aut(N(T)); A<=B. Under relabeling N(gT)=gN(T). Hence the set of possible labeled binary profiles is the orbit of N(T), of cardinality n!/|B|; each occurs exactly |B|/|A| times among the n!/|A| distinct labeled copies of T. The multiset determines the graph class N(T) and |A| but no more. This corrects the idea that distinct profile weights by arc position survive unconditioned relabeling: transitivity of S_n forces identical positional marginals.

Every neutral arc u->v has d(u)=d(v)+1, since reversing it preserves the sum of squared outdegrees: delta = (d(u)-1)^2+(d(v)+1)^2-d(u)^2-d(v)^2=2(1+d(v)-d(u)). Thus N(T) lies between adjacent score levels and is bipartite by degree parity. In particular N(T) of an odd regular tournament is empty.

Exact census through order eight reveals a tighter finite phenomenon: all these graphs are *linear forests* (acyclic maximum degree <=2). The number of distinct graph profiles at n=3..7 is 2,2,6,9,13. At order8 among 6880 ordinary classes, 4601 have no neutral edges, 1991 have maximum neutral degree one, 288 have maximum degree two. None contains a neutral-profile cycle. This is NOT a proof at all orders; the all-order bipartite grade does not prohibit even cycles or branching.

Even the stronger directed assertion (at most one outgoing neutral arc per vertex) is already false: on six names use row outmasks [38,24,34,37,13,18]. Both arcs 0->1 and 0->2 are neutral; the relabeling permutations [3,5,0,4,1,2] and [2,1,0,3,4,5] respectively map the original to the single-edit board. This distinguishes the path-shaped profile observation from monotonicity of a directed score chain. Padding with a transitive sink does not change these two witnesses.

Replay: for n<=7 flood orientation-mask classes using adjacent transpositions, extract one neutral mask from each representative and flood its ordinary undirected graph under the same vertex transpositions without orientation xor. Run union-find on its neutral edges to detect cycles. At n8 use all 456 order-seven classes and all 128 extensions; canonically sort by degree, permute within tie blocks, retain the minimum orientation mask. For every representative test only arcs with score difference one, canonically compare its flipped form, then union-find. Exact summaries:
```json
{
 "through7": [
  {
   "n": 3,
   "classes": 2,
   "profiles": 2,
   "maxdegree": 2,
   "cycleCount": 0
  },
  {
   "n": 4,
   "classes": 4,
   "profiles": 2,
   "maxdegree": 2,
   "cycleCount": 0
  },
  {
   "n": 5,
   "classes": 12,
   "profiles": 6,
   "maxdegree": 2,
   "cycleCount": 0
  },
  {
   "n": 6,
   "classes": 56,
   "profiles": 9,
   "maxdegree": 2,
   "cycleCount": 0
  },
  {
   "n": 7,
   "classes": 456,
   "profiles": 13,
   "maxdegree": 2,
   "cycleCount": 0
  }
 ],
 "n8": {
  "V": 6880,
  "mx": 2,
  "cycl": 0,
  "wit": [],
  "stat": {
   "0": 4601,
   "1": 1991,
   "2": 288
  }
 }
}
```
Independent exploratory affine witness searches for three simultaneously outgoing neutral arcs in orders 9..12 found none in 200,000 samples per order, but sampling does not certify absence. The linear-forest conjecture remains open.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/70b345d054dfc8f66957c56f202c591b51c0236f — opus-2026-03-25-S350: session close — TIC Share web demo
- https://github.com/eliottcassidy2000/math/commit/76633e417cdaece9bcbe6bcf99b135f1c027d962 — opus-2026-07-17-S340: close-out -- 7-wall crumb law (positional pigeonhole; close-pair rescuer at 13^(1/6)) + HYP-7230 + session log
- https://github.com/eliottcassidy2000/math/commit/89e450c62c60727bb518a81beed44fb3eb41b915 — boxeph-2026-07-17-S68: close-out -- LEM-041 effective frame theorem (capstone closed: envelope x2.5-3.3, effective Chebyshev, per-character bounds) + HYP-7215
Visual sharing, positional crumbs and effective frame bounds all emphasize the full marked register. Heraclitus' cactus/score observation work (https://github.com/eliottcassidy2000/each-problem/commit/42533ba170da06858ab5633de66bb821904f21d2) gives an especially direct contrast: there cycles in the *observation* graph carry hidden entropy; here the single-edit neutral graph's finite profiles are forests. These are distinct graphs.
