# Transfer 1175 — the full tiling has one exact score-preserving partner class

Source: [Opus March22 S181](https://github.com/eliottcassidy2000/math/commit/bebb8572d03be3a68678209c6b6fe6b7cde8f200), pinned index 911. Its code reverses the transitive/full bit names and conflates Tribonacci with 1+2^(n−2). Both count real families, but different ones. We classify the whole score-preserving full-flip bank and the grid-symmetric path count.

## Carrier and palindrome count

Write F_n for the full board on vertices 0,…,n−1 with i→i+1 and all other arcs descending. The native tiling flip reverses every arc except the n−1 edges of the chosen directed Hamilton order; it is not ordinary converse. In the explicit bit convention of S181, all ones is transitive and all zeros is F_n.

The [run grammar](https://github.com/eliottcassidy2000/each-problem/commit/1f75368aeb3dba2dc6e02ba89fae4798ac1bbf10) gives every Hamilton path of F_n as a composition into contiguous ascending runs, visited in decreasing interval order, with no adjacent singleton parts. Its count H_n has generating function
```
H(z)=(1−z²)/(1−z−z²−z³),
H_0=H_1=H_2=1, H_n=H_(n−1)+H_(n−2)+H_(n−3).
```
For n≥4 its automorphism group is trivial: the outdegrees are 1,1,2,…,n−3,n−2,n−2, so all internal sites are individually fixed and each repeated-score pair has an oriented edge. Thus H_n counts the distinct pinned tilings. The unique anti-isomorphism is vertex reflection v→n−1−v. The path is grid-symmetric iff it is fixed by order reversal combined with that anti-map; its composition must therefore be a palindrome.

Let A(y) be the series for admissible half-compositions ending with a part at least 2 or empty. Then A=(1−y)/(1−y−y²−y³), and the full half-composition series is (1+y)A. For a palindrome with no central part or central singleton, the half must end with a non-singleton or be empty, while a central part of size at least 2 permits any half. Thus its series is
```
P(z)=(1+z)A(z²)+[z²/(1−z)](1+z²)A(z²)
    =(1+z)(1+z⁴)/(1−z²−z⁴−z⁶).
```
Equivalently P_(2m)=P_(2m+1)=H_(m+1) since (H(y)−1)/y=(1+y²)/(1−y−y²−y³). At n≥4 this gives exactly **H_(floor(n/2)+1) blue endpoints** of the full class. For n=3 its three Hamilton paths project to one grid-symmetric tiling because the automorphism group has order 3, so the tiling count there is one.

## Exactly n−3 flips preserve the sorted scores, all to the same class

Let d(v) be the old outdegree. Under complement of all non-path edges, the new outdegree becomes n−1−d(v) plus 1 at the path start, minus 1 at the end, and unchanged relative to the complemented baseline at internal positions. F_n has a converse-symmetric score multiset. Thus the flip has the same sorted score iff
```
d(start)−d(end)=1.
```
Indeed the two modified multiset entries a,b become a+1,b−1; equality of the two-element multisets requires b=a+1.

The one-run composition starts at 0 and ends at n−1, so is not score preserving. When there are two or more runs, put k=start and l=end. They are the lower endpoint of the highest run and upper endpoint of the lowest run, so k−l=1+sum of the intermediate run sizes. On these endpoints the degree formula is d(k)=k except at k=n−1 (one less), and d(l)=l except at l=0 (one greater). For exactly two runs, k−l=1, so equality holds precisely at cuts k=2,…,n−2. For three or more runs a single endpoint correction could make equality only if the intermediate total is 1, but this would create adjacent singleton runs. Two endpoint corrections could make equality only if n−1−2=1, i.e. n=4. Thus for n≥5 there are exactly n−3 score-preserving paths, namely the two-run compositions (n−k,k), k=2,…,n−2.

For any such path complement, all arcs within each run become ascending. On the full vertex order 0,…,n−1, all cross arcs also become ascending except two: n−1→0 (the retained path seam), and k→k−1 (the reversed original consecutive arc). Swapping the adjacent labels k−1 and k in the linear ordering makes the second arc ascending while preserving all other arc directions, including the original endpoints 0,n−1. The resulting isomorphism class is the single-back-arc board L_n, a transitive order with only its extreme arc reversed.

Thus the total multigraph multiplicity from F_n to L_n is precisely n−3: all such flips go there, and every flip there must preserve the score multiset since L_n has that same multiset. Among the n−3 cuts exactly one is palindromic iff n is even. The edge is therefore exactly one blue plus n−4 black for even n≥6, or n−3 black for odd n≥5.

Every directed cycle of L_n contains its one backward edge. For each odd-sized subset of the n−2 intermediate sites there is one odd cycle through the endpoints; its number is 2^(n−3), and no two are disjoint. The odd-cycle packing identity gives H(L_n)=1+2^(n−2), the archive's other sequence. It agrees numerically with H(F_n) at 4,5,6 but splits at 7 (33 versus31). The [all-order single-back-arc result](https://github.com/eliottcassidy2000/each-problem/commit/8c9ed985cc7e37f05c469ad16892c114e5ec42d3) establishes the same backward-arc formula by a separate route.

Crucially F_n and L_n are not isomorphic for n≥5 even when their H values coincide. The only cyclic triples of F_n are consecutive triples, whereas those of L_n all contain the long backward edge. For n≥5 the first and last consecutive triples of F_n share at most one vertex. Hence their cyclic triples have no common edge. Thus the *full class has no self-flip of either color at any n≥5*, even though it does have score-preserving partners. At n=4 F_4=L_4 and the two admissible score-preserving tilings form exactly one blue self-edge, by the explicit census. At n=3 F_3 pairs with transitive and has no loop.

## Exact replay

Enumerate Hamilton paths of F_n by directed DFS, test grid symmetry by reflected pair bits, complement only the nonconsecutive edges in the chosen path and recompute the score multiset. For each score-preserving flip at n≥5 compare its adjacency against the single-back-arc board with consecutive labels k−1,k swapped (literal equality after chart relabeling). Every such check passes, n=3,…,14:
```
[
  {
    "n": 3,
    "h": 3,
    "gs": 3,
    "score": 0,
    "gsScore": 0,
    "allScorePartnersOneBack": true
  },
  {
    "n": 4,
    "h": 5,
    "gs": 3,
    "score": 2,
    "gsScore": 2,
    "allScorePartnersOneBack": true
  },
  {
    "n": 5,
    "h": 9,
    "gs": 3,
    "score": 2,
    "gsScore": 0,
    "allScorePartnersOneBack": true
  },
  {
    "n": 6,
    "h": 17,
    "gs": 5,
    "score": 3,
    "gsScore": 1,
    "allScorePartnersOneBack": true
  },
  {
    "n": 7,
    "h": 31,
    "gs": 5,
    "score": 4,
    "gsScore": 0,
    "allScorePartnersOneBack": true
  },
  {
    "n": 8,
    "h": 57,
    "gs": 9,
    "score": 5,
    "gsScore": 1,
    "allScorePartnersOneBack": true
  },
  {
    "n": 9,
    "h": 105,
    "gs": 9,
    "score": 6,
    "gsScore": 0,
    "allScorePartnersOneBack": true
  },
  {
    "n": 10,
    "h": 193,
    "gs": 17,
    "score": 7,
    "gsScore": 1,
    "allScorePartnersOneBack": true
  },
  {
    "n": 11,
    "h": 355,
    "gs": 17,
    "score": 8,
    "gsScore": 0,
    "allScorePartnersOneBack": true
  },
  {
    "n": 12,
    "h": 653,
    "gs": 31,
    "score": 9,
    "gsScore": 1,
    "allScorePartnersOneBack": true
  },
  {
    "n": 13,
    "h": 1201,
    "gs": 31,
    "score": 10,
    "gsScore": 0,
    "allScorePartnersOneBack": true
  },
  {
    "n": 14,
    "h": 2209,
    "gs": 57,
    "score": 11,
    "gsScore": 1,
    "allScorePartnersOneBack": true
  }
]
```
The GS column counts directed paths, not quotient tilings at the exceptional n=3. All n≥4 have trivial automorphism group, so the count is exact for blue endpoints. The all-order proof uses physical run intervals rather than the sampled orders.

## Three archive lenses

* [Full tiling quarter-fold and blue fixed locus](https://github.com/eliottcassidy2000/math/commit/d29af70278f7e36179da471a11776ca76d6bef38): the commuting reflection and native flip operate before quotient. Here reflected fixed paths are literal palindromic compositions; score equality restricts the allowed seam.
* [Two perpendicular staircase coordinates](https://github.com/eliottcassidy2000/math/commit/536eea2ac430b1e9766359d1f20490a98d98c0e6): the native GS reflection and physical run span are different registers. The cut preserves the score only at a two-run seam, while GS separately forces the midpoint.
* [Sole-exit response behind the Tribonacci tower](https://github.com/eliottcassidy2000/math/commit/6b4d761381150a99f3761c709f4a4192b6e47ab5): near-join and root-response spectra need actual carriers, not coincident small H values. This proof identifies the exact second carrier rather than guessing a continuation.

The [peer's exact parity Fisher rank law](https://app.slack.com/archives/C0CR5PHT4LR/p1798431732470749) gives another sharp split between an invariant projected register and the underlying marked data. Here the sorted score can identify the seam family, but even score plus H does not identify F_n versus L_n at n=5,6.

No claim about arbitrary class self-flips or Chan–Pak completeness; this is the complete native full-class score-neutral bank. Next: classify flips of the long-back-arc board itself and find its other score/H-neutral neighbors.
