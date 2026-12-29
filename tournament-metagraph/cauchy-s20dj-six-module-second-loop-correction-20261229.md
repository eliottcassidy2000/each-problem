# Second nontwin loop correction: the unique six-vertex module

Transfer 1203, [S20dj](https://github.com/eliottcassidy2000/math/commit/cda33a8c6c5b06e45af701f0c08a7ed773cfb62a), which counts directed neutral arc orbits and explicitly asks whether the complex sector persists. We extend the [four-module theorem](https://github.com/eliottcassidy2000/each-problem/commit/5cda88b56a521293ed577220270af86f94e963fc) beyond mere persistence.

Notation as before: SL_n is the number of unlabelled unordered single-arc self-loop orbits, F_n=P_(n−1) their twin subfamily, P_m the pointed tournaments on m vertices. The four-cycle-only witness family has exactly F_(n−2) loops.

**Theorem.** The nontwin loop orbits admitting a realizing permutation of type (6,1^{n−6}) are disjoint from the four-module family and are counted exactly by F_(n−4), n≥6. Moreover
```
SL_n − F_n − F_(n−2) ~ F_(n−4).
```
In particular the order-nine SL fence is now [54564,54592] without a full order-nine board census.

Proof. A realizing six-cycle has an antipodal marked edge and its support is a module because every external vertex is fixed. The six-site computation is small enough to enumerate the eight possible edge-orbit orientations from scratch. Take pi=(012345), e={0,3}, and lexicographic edge-mask indexing with bit 1 meaning i→j. Exactly eight masks satisfy pi(T)=T^e:
```
  280    nontwin; no proper module containing e    canonical unordered code 9175324
 2460    nontwin; no proper module containing e    canonical unordered code 9175324
 9298    twin    canonical unordered code 13369753
11478    twin    canonical unordered code 13369753
21289    twin    canonical unordered code 13369753
23469    twin    canonical unordered code 13369753
30307    nontwin; no proper module containing e    canonical unordered code 9175324
32487    nontwin; no proper module containing e    canonical unordered code 9175324
```
Here canonical unordered code is min over all vertex permutations p of 32768·min(p(T),p(T^e))+max(p(T),p(T^e)). For the four nontwin masks all codes equal 9175324, representing one unordered orbit. The other four all have twins and one orbit; importantly a six-cycle witness alone does not imply nontwin.

For reproducibility, enumerate all 2^15 masks, compute the signed permutation action on each unordered pair (toggle the bit if its endpoints reverse order), and retain those differing from their image in precisely e. For each retained board test every proper subset S containing vertices 0 and 3: it is a module iff every external vertex has constant incidence on S. For the four nontwin masks none pass. Check the canonical code by all 6! permutations. This is a finite exact certificate, not a heuristic graph-isomorphism filter.

Suppose two modules in the full tournament contain e and one is such a nontwin six-module. Their intersection is a module of the six-board. If the second is also a six-module, uniqueness follows from the empty proper-submodule bank in the certificate. If the second is a four-module, their intersection would be proper in the six-board and contain e, again impossible. The contraction of this unique six-module to a pointed vertex is thus inverse to substitution of the specified unordered marked six-board, exactly as for the four-module. It gives P_(n−5)=F_(n−4) orbits and proves disjointness.

For the asymptotic, all realizing permutations of the remaining loops must move at least eight vertices. Supports of size ≤6 were covered: an even cycle of length two is twin, a sole four or six cycle gives the two module families, and the other nontrivial cycles, if any, are odd of length ≥3. The only additional size-seven possibility is a four-cycle plus a disjoint three-cycle. Their cross-edge orbit is one orbit because gcd(4,3)=1; all those cross arcs point the same way. Since all other vertices are fixed, the four-cycle is a module and its restriction is the marked four-board. Hence a size-seven witness is already in the four-module family.

Set N=binom(n,2), k the moved support size, c its number of nontrivial cycles. A remaining realizing permutation has one even cycle of length ≥4 and the other nontrivial cycles of length ≥3, so k−c≥2k/3. The pair-orbit losses from support/fixed crossings and from all touched pairs are respectively
```
N−B ≥ (k−c)(n−k),  N−B ≥ k(2n−k−1)/4,
```
as in the previous proof; there are no transposed two-cycles here. The six-cycle-only pair-orbit count is B6=3+binom(n−5,2)=N−5n+18. The pointed identity contribution P_(n−5)≥2^(B6−3)/(n−6)!.

There are at most n^k permutations of support size k and at most n possible antipodal marks per permutation. After counting 2^B boards per signed orbit model, dividing by n!, and comparing against P_(n−5), it suffices to show
```
sum_{k≥8} [(n−6)!/n!] n^(k+1) 2^(B−B6+3) = o(1).
```
For 8≤k≤19, k−c≥6, so N−B≥6(n−19), beating 5n−18 by a linear margin. For 20≤k≤n/2, N−B≥kn/3 and kn/3−5n≥kn/12; the geometric tail tends to zero. For k>n/2, loss ≥n(n−1)/8 dominates n log₂ n. The same physical-witness identity used at the preceding rung bounds the residual unordered loop count by this bank, regardless of stabilizers. Its size is o(P_(n−5)), proving the stated asymptotic.

Numerical example: F_9=54256, F_7=296, F_5=12; summing them gives 54564. The exact partition upper bound from the earlier transfer is 54592. The direct six-site count SL_6=53 is now fully explained: 48 twins, four marked four-module loops, and one six-module loop.

## Three archive lenses
- [Support-six additive energy](https://github.com/eliottcassidy2000/math/commit/d9cd769b73b40c5274c6a93e284050ab912a1107) illustrates why the new sixth-support register must not be replaced by a scalar extrapolation from four.
- [Order-eight kernel parity failure](https://github.com/eliottcassidy2000/math/commit/180dfd50e8b7f2b63aff3a870c72ff802b3ea2b6) warns that an even/odd filter alone does not account for exceptional orbit types.
- [Dimension ladder](https://github.com/eliottcassidy2000/math/commit/f87458af6eb52145970dd49ec9382618dae3e78c) separates two counting axes; here witness support and quotient order likewise move oppositely under module inflation.
- [Peer's three binary joints](https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4ffeb4d75977) distinguishes a genuine sixth-power term from a lower support effect. Here the second correction is interpreted through the actual unique six-module, and support seven collapses to the older four-module by gcd=1. Higher supports can have several noncoprime cycles, so a one-term-per-even-size extrapolation is not established.
