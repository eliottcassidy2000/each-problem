# Transfer 1271 — cell uniformity is exact, and the two-cell color joint law is not uniform

Source [Opus S230](https://github.com/eliottcassidy2000/math/commit/eb31eff2b2a8605bc3076015f7c21afb8179e44b), index 1007/raw 1008. Compare the literal all-label census [Kind-Pasteur S20cr](https://github.com/eliottcassidy2000/math/commit/ca4fef96f4ef9e908df0a91705cc4ead0b42a51a): the enumerator loops over every labeled tournament and every physical arc, removing same-merged-class loops. Thus all arc cells are exactly equivalent by S_n, not merely asymptotically equivalent. If one chooses an arbitrary class representative or pins a Hamilton path, this symmetry argument does not apply. The two-cell read is richer even in the fully exchangeable ensemble.

## Law

Use a uniformly labeled tournament on n vertices, n=2m+epsilon. Let M=binom(n,2), L=(M-m)/2, q=P(T self-converse), and let B_e indicate that toggling physical arc e changes SC status. Put p=m/M, and let I be a uniformly chosen reversing-matching pattern (m transpositions and epsilon fixed points). For any fixed number of named *distinct* arcs F, write R(F)=P_I(no arc in F is an internal pair of I). For sufficiently large n there is an absolute c>0 such that, for a fixed F,

* P(B_e=1)=2q[1-p+O(exp(-cn))].
* For two distinct arcs e,f,
  P(B_e=B_f=1)=q[1-2p+u(e,f)+v(e,f)+O(exp(-cn))],
  where u=P_I(both internal), v=P_I(I(e)=f).
* For |F|>=3, P(all B_e=1 for e in F)=q[R(F)+O(exp(-cn))].

The probability q=(1+O(exp(-cn))) n!/(2^m m!) 2^(-L). Errors are absolute inside the brackets; hence they are smaller than any fixed inverse power of n. For disjoint arcs, u=1/D and v=2/D, where D=(n-1)(n-3) at even n and D=n(n-2) at odd n. For incident arcs u=0, v=0 at even n and v=1/[n(n-2)] at odd n. Therefore the disjoint-versus-incident two-cell black probability difference is (3+o(1))q/[(n-1)(n-3)] for even n and (2+o(1))q/[n(n-2)] for odd n. The marginal blue fraction tends to one, not 3/4. Conditional on a black flip at one marked cell, another specified cell is black with probability tending to 1/2; the rare SC center is a shared latent cause.

## Proof

We invoke the already proved [near-reversing involution lemma in transfer 1114](https://github.com/eliottcassidy2000/each-problem/commit/1f9c044301958c21a60ade96f76937f098189b10): in a uniformly sampled fixed-I chart, with probability 1-O(poly(n)2^-n), no different involution is within four physical arc mismatches of reversing T. This is an affine orbit-count argument; it does not assume independence of competing I. The union of the charts has count equal to their sum up to relative O(poly(n)2^-n); each chart has 2^(M-L) boards. This proves q and allows uniform chart I together with uniform chart board to replace uniform SC board at an exponentially small error. Call a chart board good if the cited no-competitor event holds.

At a good SC board only internal pairs toggle to SC; a noninternal toggle breaks two matched orientations in one two-element orbit. Thus all named flips are black precisely when F avoids the internal matching. For any N outside SC adjacent to a good SC board T, write N=T^e with e noninternal. There are exactly two physical toggles from N to SC, e and I(e): the latter repairs the same violated orbit by completing the opposite consistent setting. Any competing involution at another child would reverse T to within four mismatches, impossible by goodness. The only remaining exception is an NS board adjacent solely to bad SC boards, whose absolute fraction is bounded by M times the fraction of bad SC boards, hence q O(exp(-cn)). For a fixed e,f, the NS boards with both marked toggles black correspond bijectively, outside the exception, to a fixed I and one good chart board T with I(e)=f, via N=T^e. Count these by uniform I; the bijection fixes e to select one of the two parents, so **no factor two**. Three or more marked black flips are impossible at those good NS boards. For one marked flip, symmetry under toggling e gives exactly equal SC-to-NS and NS-to-SC probability. Combine the cases.

The matching probabilities follow by exposing the partner of one endpoint, and then another disjoint endpoint. A common endpoint can be mapped to itself only at the odd center; the other endpoints must be paired. Full R(F) by inclusion-exclusion on subsets of F that are matchings: sum (-1)^j over size-j matching subsets with factor product_{h=0}^{j-1} 1/(n-2h-1) for even n, 1/(n-2h) for odd n. Nonmatching subsets contribute zero. This gives an actual marked joint law beyond the one-cell heat map.

## Removing loop flips

The exact exchangeability extends to the archive's nonloop denominator: every permutation maps the flip event and the merged-class loop test covariantly. A loop requires some permutation g to transform T into T^e or its converse. If g moves k vertices, then at least k(n-k)+binom(k,2)-k/2 unordered edges are moved, and independent affine constraints along their cycles cost at least half that many bits. There are at most n^k permutations of a given support size k. For ordinary isomorphism, identity cannot flip one arc; summing over k>=2 gives exp(-Omega(n)). For anti-isomorphism any two fixed vertices require their arc to be the single flipped edge, hence at most two fixed vertices; the cost is Omega(n²), even after summing n! permutations. All these equations can be inconsistent but cannot yield more solutions. Thus the conditional nonloop black fraction is 2q(1-p+O(exp(-cn))). The analogous distinct-two-cell denominator differs from 1 by O(exp(-cn)) by the union bound. The unconditional numerator event that both flips are black already guarantees neither loop.

## Finite check and scope

Exact integer counts for fixed labeled marks (not a finite assertion that the asymptotic error is small):
| n | SC boards | one black | both incident black | both disjoint black |
|---|---:|---:|---:|---:|
|3|8|0|0|—|
|4|48|32|16|32|
|5|704|384|160|160|
|6|7040|9088|3392|4160|

Enumerate all 2^M bitmasks and all involutions, mark SC when some I imposes the required edge parity. For n6 the number of boards with 0,2,4,6,8,10,12 raw black flips is 2688,14400,6240,2720,1440,4320,960 respectively. Asymptotically nearly all NS vertices reached from SC have only the two paired physical black marks; this need not hold at small n. Every labeled cell ties exactly in the single-cell census by permutation transport, including for n6 with black count 9088 and nonloop count 29376 in the pinned archive.

This strengthens the [global class-color mixing correction in transfer 1118](https://github.com/eliottcassidy2000/each-problem/commit/eca591bc55da581231433061f120d28fec80dc22) with a distinct, joint physical-label read. It does not claim the same distribution under deterministic canonical representatives, Hamilton-path pinning, or weighted sampling of tilings by H. Nor does it prove a Chan–Pak result. A next question is the analogous matching law conditioned on a pinned Hamilton path; the symmetry-breaking weight of a candidate involution is exactly zero if its equations conflict with the pinned forward arcs and otherwise 2^(number of repeated nontrivial orbits among those marks), relative to the common 2^(-(n-1)) baseline.
