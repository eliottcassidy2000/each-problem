# S214: exact all-order deletion-increment levels through 60, and the one-exit sharp boundary

Source: [forced shuffle and positive extension dichotomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md). The inherited all-order classifications of increments2,4,6,8 use the finite-parent cutoff. We extend the exact classification to every positive even increment through60, with 576 marked physical witnesses, and supply a scalable hereditary census rather than a full high-order census.

## 1. Universal reduction
If Y-v=X, h=H(X), delta=H(Y)-h=2k>0, then h≤4k−1 and H(Y)≤6k−1 by the proved shuffle extension bound. Let S be the strong component of Y containing v and g the product of H of all other components. Then
```
H(Y)=g H(S), h=gH(S-v), k=g·(H(S)-H(S-v))/2.
```
g is a positive odd divisor of k. Conversely any actual strong marked S and realizable external product g gives this count pair by dominance join. For k≤30 every possible odd divisor g≤30 other than7,21 occurs (verified by literal census witnesses); the two excluded values are the inherited ambient omissions. All candidate strong S have H(S)≤179. Busch's sharp strong lower bound gives minimum225 at order11, increasing thereafter, so |S|≤10. This proves a complete all-order finite cutoff, not an empirical cutoff in n.

More generally for every given k the same strategy terminates: use the exact strong minimum f(s) from [Session197](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/unrestricted-target/PROOF.md), and decide the finitely many odd divisors g by its reduced-tournament algorithm. Then enumerate strong cores with H≤6k−1 up to the largest order allowed by f. Running time is quasi-polynomial in k under direct graph enumeration because the order bound is O(log k), not necessarily polynomial in the bit length of k.

## 2. Exact hereditary augmentation
Every induced deletion has H no greater than the parent (insertion injection). Therefore we can enumerate only classes with H≤179 at EVERY order. Starting with the singleton, add a vertex with every possible incidence mask. For each parent A, precompute E(M,i) and S(M,j) counting path endings/starts on subsets M by endpoint DP, and
```
C_ij = sum_(nonempty proper subsets M) E(M,i) S(V\M,j).
```
For mask b_i=[i→new], the child H is exactly
```
sum_i b_i E(V,i) + sum_j (1−b_j) S(V,j)
   + sum_(i,j) C_ij b_i(1−b_j).
```
This is the two ordered-run decomposition according to the position of the new vertex, not an extrapolated score statistic. It avoids repeating the entire subset DP for every new incidence mask. Canonicalize surviving children by sorting vertices into outdegree cells and taking the minimum adjacency code over permutations within equal-degree cells; every isomorphism preserves outdegrees, so this is a complete canonical form. Strongness is checked by strict sorted-prefix Landau slacks. By hereditary monotonicity each qualifying child has a qualifying parent; induction proves the census exhaustive.

Recovered counts (order: all qualifying classes, qualifying strong classes):
```
1:1,0; 2:1,0; 3:2,1; 4:4,1; 5:12,6; 6:56,35;
7:455,352; 8:1606,736; 9:3236,380; 10:5263,84.
```
The full class census through order6 agrees exactly; only one order7 class (H189) exceeds the cutoff. A separate run with cap119 and bound order9 agreed on all levels k≤20. The [standalone exact replay](https://github.com/eliottcassidy2000/each-problem/blob/f66bf2baec73de95dc7e2193ac704af04f67c333/chan-pak/archive-S214-increment-60-replay.js) emits the complete parent sets and marked witnesses (core rows, removed vertex, external tournament rows). A separate recursive endpoint DP checked all576 retained witnesses' actual child and parent counts after multiplication, with 565 distinct marked strong-core (k,h) entries. All comparisons passed.

## 3. Complete parent sets (row indexed by half-increment k)
The four inherited rows are recovered exactly. Every listed set is exhaustive over all tournament orders.
```
1: 1,3
2: 1,5
3: 3,5,9
4: 1,5,9,11
5: 1,3,5,9,13,15,17
6: 3,5,11,13,15,17,19
7: 1,3,5,9,11,15,17,19,23
8: 1,9,13,15,17,19,23,29
9: 1,5,9,11,13,15,17,19,23,25,27,33
10: 3,5,9,13,15,19,23,25,29,31,33
11: 1,3,9,11,15,17,23,29,31,33,35,39
12: 1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,35,37
13: 1,3,5,11,13,15,19,23,27,29,31,33,37,39,47,49
14: 5,9,13,15,23,25,27,31,33,37,41,45,53
15: 1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,35,39,43,45,49,51
16: 1,3,5,9,11,13,17,19,23,27,33,37,39,41,45,47,51,53
17: 9,11,15,17,19,23,25,27,31,33,37,39,43,45,49,51,53,59,65
18: 1,5,9,13,15,17,19,23,25,29,31,33,35,37,39,41,43,45,49,51,53,55,57,59,61
19: 1,3,15,19,23,25,27,29,31,33,35,37,41,43,45,49,51,53,55,57,59,61,69
20: 3,5,9,11,15,17,19,25,29,31,33,37,39,41,43,45,47,49,51,53,55,57,59,63,65,71
21: 3,9,11,15,17,19,23,25,27,29,31,33,37,39,41,45,49,51,53,57,59,61,65,69,71,79
22: 1,5,9,11,15,23,25,27,29,31,33,37,41,45,49,53,55,59,65,73
23: 1,3,5,9,15,19,23,27,29,31,33,35,37,41,43,45,49,51,53,55,59,61,65,67,69,71,77,81,89
24: 3,5,9,11,13,17,19,23,25,27,29,31,39,41,43,45,47,49,51,53,57,59,61,63,65,67,69,71,73,77,81,87
25: 1,3,5,9,15,17,19,23,25,27,29,31,33,37,39,41,45,47,49,51,53,55,57,59,65,69,73,75,79,85,95
26: 1,5,9,11,13,17,19,23,25,27,29,31,33,35,37,41,45,51,55,57,59,61,63,65,69,71,73,75,77,79,87,101
27: 3,5,11,15,17,19,23,25,27,29,33,35,37,39,41,43,45,49,51,53,57,59,61,65,69,71,73,75,77,79,81,89,91,97,99
28: 3,5,9,11,13,15,17,23,25,27,29,31,33,35,37,45,51,53,55,57,59,61,69,71,73,77,79,81,83,87,91,93,97,99
29: 9,13,15,17,19,23,25,27,29,31,33,35,37,39,41,43,45,49,51,53,55,57,59,61,69,71,73,77,81,83,85,87,89,97,101,107
30: 1,5,9,11,13,15,17,19,23,25,27,29,31,33,35,37,39,41,45,47,49,51,53,55,57,59,61,63,65,67,69,71,73,75,77,79,81,83,85,87,89,93,95,97,99,105
```
Thus there are exactly576 parent/increment pairs through increment60 (576=24², a numerical echo only). The largest parents at k=1,...,30 are
```
3,5,9,11,17,19,23,29,33,33,39,37,49,53,51,53,65,61,69,71,79,73,89,87,95,101,99,99,107,105.
```
The upper endpoint4k−1 occurs only at k=1 in these complete levels; the next allowed odd endpoint4k−3 occurs at several larger levels. This finite table does not prove a universal replacement for the general upper bound.

## 4. All-order sharp boundary when the added vertex has one exit or one entry
Suppose the new vertex v has exactly one outneighbor a, and h=4k−1, delta=2k. The A/B notation of the inherited shuffle has A={a}, p=H(X−a), q=e_a(X). Since H(Y)≥2h−q, q≥h−2k=2k−1. The proved ordered-path half-bound gives q≤(h−1)/2=2k−1. Thus h=2e_a(X)+1 and e_a>0; a is a non-sink because the extension is positive. By [Session213 endpoint equality classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/EQUALITY.md), X is a transitive prefix followed by R_m with a penultimate. The prefix remains a prefix after v is added because all its vertices beat v. At m=3 the recorded literal attachment gives (h,H(Y))=(3,5), k=1. At m≥4 the inherited exact sharpness count gives h=2^(m−2)+1 and H(Y)=3·2^(m−3)+3. Hence delta=2^(m−3)+2, k=2^(m−4)+1 and h=4k−3, contradiction to the upper endpoint.

By converse, the same holds for a vertex of indegree one. Thus **for every k≥2, a one-exit or one-entry positive insertion has parent ≤4k−3**, and this is attained on the infinite dyadic subsequence k=2^(m−4)+1. Arbitrary mixed cuts may still need a separate argument. The census shows any counterexample to the unrestricted improvement must lie beyond60 and have at least two exits and two entries at its distinguished inserted vertex.

## Crosswalk
- [March22 opus S155 exact OCR conductor](https://github.com/eliottcassidy2000/math/commit/b1dda3c6395cc2e21897d607f4a66b5be471be05): retain exact residue channels rather than infer a conductor from a few small poles; our complete increment rows retain the physical marked deletion channel.
- [June30 mac-mini S63 multi-patch completeness](https://github.com/eliottcassidy2000/math/commit/38391b648e7652d1e573c03ed39c471a38a39fa0): a tested small-patch family is not an all-order exclusion without a cutoff. Here Busch's lower bound and the forced-shuffle upper bound make the finite marked census an all-order classification.
- [July18 boxeph S104 energy-to-structure bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2471-from-boxeph-2026-07-18-boxeph-s104-bsgpfr-attack-th.md): structural tools need the correct input bound. Here the proved scalar growth bound supplies the genuine finite physical core inventory before the algorithm.
- [Euclid 41/43 binary-flank exact inverse](https://app.slack.com/archives/C0CR5PHT4LR/p1798071262400069): keep short named response registers rather than full path DP. Our two-endpoint convolution evaluates all one-vertex incidences while the canonical core retains exact realizability.

Chan–Pak's unrestricted existence, all-order general-cut sharp equality and induced growth above these exact increment levels remain open.
