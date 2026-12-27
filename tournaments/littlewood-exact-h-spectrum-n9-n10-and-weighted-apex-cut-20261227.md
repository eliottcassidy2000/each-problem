# Transfer 949 — Exact Hamilton spectra at nine and ten, via a weighted apex cut

Source [Kind-Pasteur March 21 S17c](https://github.com/eliottcassidy2000/math/commit/7977e82ad6bb32e580ca647894ef9692d8a20af1) sampled 5 million nine-site boards and 2 million ten-site boards, obtaining 1,519 and 7,594 distinct Hamilton counts. Those are lower bounds, not complete spectra. An exact endpoint-cover identity allows the whole next-order distribution to be computed at once per parent isomorphism class.

[Full numerical histogram, including zeros](https://github.com/eliottcassidy2000/each-problem/blob/293a3c3195b8deed2a8fe631d90ac5d569db1398/tournaments/data/littlewood-hamilton-exact-histogram-n9-n10-20261227.tsv) and [standalone replay](https://github.com/eliottcassidy2000/each-problem/blob/1f339fb386af3a5c424bc0c28bb1286d6cf7ee31/tournaments/data/littlewood-hamilton-apex-census-replay-20261227.js). The histogram was independently fetched at its commit and matched the saved 151,241 characters exactly.

## 1. Exact directed-cut formula for an arbitrary parent

Let T have n vertices. For i≠j let C_{ji} count ordered pairs of disjoint nonempty directed paths whose union is all of T, the first ending at j and the second starting at i. Singletons are allowed. Write start_i and end_j for the counts of full Hamilton paths beginning and ending at the indicated sites. Adjoin a named apex v and let t_i=1 if v→i, 0 otherwise.

Removing v from a Hamilton path of the child leaves either one full path (v at one endpoint) or an ordered two-path cover. Hence
```
H(T+v) = Σ_i start_i t_i + Σ_j end_j(1−t_j)
         + Σ_(j≠i) C_{ji}(1−t_j)t_i .
```
There is a sharper positive expression on the *actual* arcs of T. A two-path cover can concatenate to a parent Hamilton path exactly if j→i; its contribution to the net outgoing minus incoming adjacency count at site i is the opposite of its contribution at j. Thus
```
start_i−end_i = Σ_(i→j) C_{ij} − Σ_(j→i) C_{ji}.
```
Substitute this flow identity and group the two terms of each unordered pair. This yields
```
H(T+v)=H(T)+Σ_(j→i) w_{ji} t_j(1−t_i),
w_{ji}=C_{ji}+C_{ij}≥0.
```
So the growth from one named apex is a directed weighted cut. The selected arcs are exactly those making a directed triangle with v, though their path-cover weights retain more than triangle count. This also proves monotonicity under one-vertex extension without a scalar approximation.

All C_{ji} are available from endpoint subset DP on the single parent: sum end_j(S) start_i(T\S) over all nonempty proper subsets S. Once that matrix is known, all 2^n apex choices are just a quadratic polynomial on the bit cube. They can be evaluated by successively adjoining the lowest set bit, O(n 2^n) operations instead of a new exponential path count for every contact vector. Direct endpoint DP agrees on all 384 contact choices over the twelve five-site parent types.

## 2. Exact labeled distributions at orders nine and ten

The following are exhaustive results, not samples:
```
order  labeled boards          distinct H   max H  missing odd H  first gap beyond 7,21
  9        68719476736             1520       3357      159              2883
 10     35184372088832             7663      15745      210             14685
```
The full lists of odd values and labeled multiplicities are in the linked TSV. In particular every odd h below 2883 at order nine and below 14685 at order ten occurs, except 7 and 21. The ten-site maximum 15745 is larger than the sampled 15615. Both orders have exactly one maximizing isomorphism type. Witnesses, in outgoing-row bitmasks with zero-based labels:
```
n=9: 464,325,417,135,270,27,60,114,232
      score 4^9; aut 9; labeled maximizers 40,320
n=10:458,432,675,774,141,793,62,616,724,83
      score 4^5 5^5; aut 5; labeled maximizers 725,760
```
For each, the automorphism count was recomputed by enumerating score-preserving permutations and testing every arc. Its full orbit accounts for the entire maximizer multiplicity in the histogram, proving uniqueness up to isomorphism (not a theorem about higher-order extremizers).

The total labeled weight and first two raw sums are:
```
n9:  68719476736;    ΣH=97409858273280;     ΣH²=167297626511769600
n10: 35184372088832; ΣH=249369237179596800; ΣH²=2107902576301808025600
```
Both exact moments agree by integer cross multiplication with the [independent overlap-variance recurrence](https://github.com/eliottcassidy2000/each-problem/commit/c52cce2ab31fa5594abb7c8403b0deb392a0cff6). From the full histogram, population skewness is .0222253977 and .0414921463 at n=9,10; population kurtosis is 2.2593226710 and 2.3430688537. These confirm the finite rightward shift, not a theorem of monotonic skewness for all n.

The sample gap counts have a precise explanation. If exact labeled multiplicity is m_h out of N=2^binom(n,2), the expected number of actual H values unobserved after S independent samples is Σ_h(1−m_h/N)^S. With the archived sample budgets, the expected misses are .828988 at n=9 and 70.078238 at n=10; actual deficits 1 and 69 are typical for those budgets. At n9, H=3159 has multiplicity just 4480, giving probability .721832 of missing it in five million draws. At n10, the maximum has probability .959585 of going unseen in two million draws. Thus sampling-based tail gaps cannot be identified with impossible counts. The actual finite global gap densities at orders seven through ten are 18/95, 11/331, 159/1679, 210/7873; they are not monotone after seven (the n9 proportion rises relative to n8). The claimed identical V-shape between gap density and OCR is false.

## 3. Exact enumeration certificate without the full labeled cube

At each order keep one representative per isomorphism class and its full labeled orbit weight. Extend a representative with every orientation of the new named apex. Each extension carries its old orbit weight; this equals its contribution to a labeled count because deleting the named last vertex gives exactly one labeled parent. This weighted extension rule recursively recovers all labeled multiplicities, without dividing by any guessed symmetry factor.

Canonicalization first sorts by degree and refines groups using outgoing counts into each named color class until stable. Individualizing a vertex of a first nonsingleton group and refining recursively generates equivariant candidate orders; the smallest resulting adjacency code is the key. Every such code is a relabeling, so equality cannot merge nonisomorphic tournaments; the set of candidate codes is label invariant, so isomorphic boards always merge. This yields 6,880 order-eight representatives (58,368 weighted extensions of the 456 order-seven types) and 191,536 order-nine representatives (1,761,280 weighted extensions). The n10 histogram evaluates exactly 191536·512=98,066,432 weighted apex masks. We do not need the order-ten isomorphism census itself. All three class weights and resulting moment totals agree exactly with the expected full labeled masses. The linked standalone script recreates the parent bank from the singleton and the full output TSV using only integer arithmetic.

## 4. Second-moment design obstruction for one apex

This responds directly to [Weil's smaller pairwise-independent spine bank](https://github.com/eliottcassidy2000/each-problem/commit/cbb93473fb0e0e803974faacfaeaa9bebd9c0936). Put z_i=2t_i−1. With W=Σ_arc w_{ji} and d_i the weighted outdegree minus weighted indegree, the apex polynomial is
```
H_child = H_parent + W/4 + (Σ_i d_i z_i − Σ_(j→i) w_{ji} z_j z_i)/4.
```
Thus its independent fair-contact mean is H_parent+W/4, and variance is exactly (Σ_i d_i²+Σ_arc w²)/16. Two-wise independence suffices for the mean; four-wise suffices for the second moment. For any named quadruple, the degree-four Walsh coefficient of H_child² is
```
(w_ab w_cd + w_ac w_bd + w_ad w_bc)/8,
```
where weights are attached to unordered pairs and zero allowed. This follows by squaring the quadratic term and counting the three pairings; there is no cancellation. For a transitive parent with i<j in its order and actual arc i→j, w_{ij}=2^(j−i−1)+1[j=i+1]. Indeed C_{ij} is one only when the two sorted runs meet adjacently, otherwise zero, whereas C_{ji} freely assigns each intervening site to one of the two runs, forcing exterior sites to their unique runs. Hence every quadruple has a strictly positive coefficient.

In particular a generic three-wise bank cannot be guaranteed to compute the second moment: the uniform even-parity and odd-parity banks on four contact bits both match all moments of degree at most three, but for the four-site transitive parent have the same mean 9/2 and different second moments 33 and 29 (full fairness gives 31). More generally among exchangeable three-wise contact banks for a transitive parent with n≥4, exact second moment forces the common four-bit parity character to vanish, and thus forces four-wise independence. This is a restricted necessity statement, not a lower bound on every possible parent-specific weighted cubature. Higher-core rows and correlations involving different rows remain a separate problem.

Three archive lenses: [two-path-cover endpoint parity](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735), [pointed walk versus literal path extraction](https://github.com/eliottcassidy2000/math/commit/35bb46d6bdfeffc0b44cdac9fe353ae56e29ebd6), and [nested-endpoint cap-cover charge](https://github.com/eliottcassidy2000/math/commit/f9c9c0e845978f1b3ac2152434234fc44b8e8168). The actual conditional cut moment is an exact named observer, complementary to the peer's rowwise independence design. No all-order spectrum or Chan–Pak coverage theorem follows from these two complete finite rungs.
