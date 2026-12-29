# Transfer 1513 — half-open disjoint windows: exact all-chain fugacity and product survives

Source [Oracle May1 S2](https://github.com/eliottcassidy2000/math/commit/43da82d6228b9b51a80602c1f08fb6b9d03a5709), trienerments.tex §pair-dp and chain correction. The stated disjoint-half-open product is actually correct, but the proof conflates edge-disjoint windows with vertex-disjoint windows, and the claimed negative correction for chained tiles is false. Here is the exact chain formula (and odd-m observer correction).

Let T be the forward transitive tournament on ordered vertices, except for backward arcs a_i→b_i with r_i=a_i−b_i≥2. Assume all half-open intervals [b_i,a_i) are pairwise disjoint, ordered left to right. Group the windows into maximal chains, with adjacent windows in a chain satisfying a_i=b_{i+1}. Distinct chains have at least one forward-only cut separating their endpoint intervals.

**Theorem.** For each chain of l windows put w_i=2^(r_i−1). Its odd-cycle packing polynomial is exactly
I_chain(z)= Σ_{J⊆{1,...,l}} (z/2)^{runs(J)} ∏_{i∈J} w_i,
where runs(J) counts maximal consecutive runs of selected indices. The polynomials of different chains multiply. In particular
**H(T)=I_T(2)=∏_i(1+2^(r_i−1))**
even if the windows share endpoints. There is no negative chain correction to H in this class. At generic fugacity z the chain run statistic matters.

## Proof

Every directed cycle uses at least one backward arc. For a closed walk, across any cut the number of forward crossings equals backward crossings. Therefore a directed cycle cannot cross a cut at which none of its used backward arcs crosses. This confines a cycle to one chain and forces its used backward arcs to constitute a consecutive run i..j (a missing middle window provides a cut with no used backward crossing).

In a run of length h=j−i+1, the shared endpoints force all its selected backward arcs to be traversed consecutively in reverse order: each shared endpoint has its selected incoming and outgoing arcs specified. The remainder is a strictly increasing path from b_i to a_j. Set R=a_j−b_i=Σ_{i..j}r_t. Its intermediate vertices must avoid the h−1 chain-junction endpoints already used, leaving R−h available interior sites. Any chosen subset of those sites yields a unique increasing remainder. If h=1 the direct remainder is disallowed because the interval endpoint arc is backward; but the odd-cycle condition automatically rules this out. More generally the resulting cycle has h+1+u vertices for u selected interior sites; it is odd iff u≡h mod2. Since every r_t≥2, R−h≥1. Exactly half of the 2^(R−h) subsets have the required parity. For h≥2 all increasing remainders are valid because no consecutive pair of their selected sites is a reversed adjacent-chain endpoint arc. Thus the number of individual odd directed cycles on that run is 2^(R−h−1)=(1/2)∏_{i..j} w_t.

Two distinct runs that touch at an endpoint cannot coexist as disjoint cycles. Runs separated by at least one unselected window occupy disjoint vertex intervals. For a pack let J be the set of used backward arcs. Its constituent cycles must be exactly one on each maximal run of J: adjacent used arcs must belong to the same cycle since they share a vertex. Conversely independently selecting a cycle on each run makes a valid disjoint pack. The product of run counts and z per cycle proves I_chain. Distinct chains do not interact by the same cut argument; singleton/transitive spectators add no odd cycles. At z=2 each factor z/2 disappears, and the subset sum factors as claimed.

For two touching range-two windows (0,2),(2,4), H=9, not 9−8=1. Indeed I(z)=1+4z: the two individual triangles share the middle vertex, but the combined run supplies one additional triangle and one five-cycle. The independence polynomial of two separated range-two windows is instead (1+z)^2. They agree only at z=0 and z=2; the product of H remains exact. This is an actual symmetry cancellation, not a scalar coincidence asserted from a finite census.

Direct Hamilton subset-DP checks chain gaps 2,2→9; 2,3→15; 3,3→25; 2,2,2→27; 2,3,2→45; 3,3,3,2→375.

## Odd tile-count extension of the independent Zeckendorf aggregate

The archive's binary no-consecutive-ones selection language is separate from geometric disjointness. For product-weight proxy H_approx(z)=∏ h_i^{z_i}, the one-bit transition on column (F,C) is
M(h)=[[1,1],[h,0]],
initialized (1,0). The archive pair transition is M(h_right)M(h_left) exactly, and for odd m append the final M(h_last). Its current code collapses the two states at the last step, yielding the correct TOTAL but not a correct terminal constrained-state register. The one-bit rule preserves both for arbitrary continuation. If the same range repeats l times in the diagonal sweep, raise M(h) to the l-th power by binary exponentiation. Thus the product proxy moments Σ H_approx^p over all no-adjacent strings can be evaluated for every m by replacing every h with h^p, with O(n log n) matrix operations for range-constant blocks. This is arithmetic-operation complexity; it does not imply that the proxy equals true H when windows overlap in their interiors. Also m=binom(n−1,2) is even for n≡1,2 mod4, not the archived 0,1 assertion.

Three archive lenses: [Oracle May1 chain correction](https://github.com/eliottcassidy2000/math/commit/43da82d6228b9b51a80602c1f08fb6b9d03a5709), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The [squarefree determinant fugacity](https://github.com/eliottcassidy2000/each-problem/commit/bc2625aa3536124cc9de593f70deb70849db136b) retains joint cycle supports, explaining why generic z distinguishes the two even when the evaluation at2 agrees. No general interior-overlapping Zeckendorf H formula or Chan–Pak proof.
