# Top-contact coefficients: exact size reduction and the cubic physical readout tax

The [universal top-contact construction](https://github.com/eliottcassidy2000/each-problem/commit/cafe9dcf1faf56a6aa3956abe8ac6871a8986d05) uses a square 0/1 cut M between shores R and C of size m, with B→R and C→B. It encodes N=per(M) as the factorial-normalized top run contribution. Define f(N) as the minimum order of such a 0/1 permanent representation, with no uniformity requirement on M.

**Exact reduction.** Within this square-contact, top-run model:
```
least board order exhibiting the mode          = 3 f(N)+1;
least unnormalized top-mode contribution       = N·f(N)!·(f(N)+1)! .
```
Every actual Hamilton total containing that mode is at least N³(f(N)+1). This lower bound is unconditional and concerns this particular physical readout, not a lower bound for an arbitrary tournament with H=N.

**Asymptotic handoff.** Theorem 3 of [Shitov's preprint, The range of 0–1 permanents](https://doi.org/10.13140/RG.2.2.24021.69606) states f(N)∼log N/log log N. Taking that external preprint theorem as input, this improves the least board order from the explicit O(log N) construction to
```
(3+o(1)) log N/log log N.
```
The optimal physical Hamilton read magnitude in the square-contact top-mode model is N^(3+o(1)), with the lower cubic power already proved without that input. This deduction does not independently verify the entire preprint or claim a more efficient algorithm for finding a permanent representation.

## Cover count and physical price

For a B-run profile with l=m+1, the m intervening A-paths must each begin in R, end in C, and use at least two vertices. Since the whole source has exactly 2m vertices, these are all two-site runs and no endpoint runs in A are possible. The unordered matching of these m runs is a perfect matching of M, and their orders contribute m!. For any B admitting l nonempty ordered spanning paths, permutation of those paths acts freely, so its ordered cover count F_B(l) is at least l!. For B of size l, every cover is all singletons and F_B(l)=l! regardless of internal orientation. Thus the smallest possible gadget size and mode contribution are both attained by choosing a size-l gadget, optionally transitive for the known signed Stirling readout.

A positive permanent ensures a nonzero entry in every row and column. This makes the graft strong for every nonempty B: every R can go through a C to B; every C is reached from B through some R; paths between different B sites can use a full R-to-C excursion. No additional guard vertices are required. Therefore the exact minima really are 3f(N)+1 and the stated factorial product. Moreover per(M)≤m!, because there are only m! possible permutations. Thus
```
H≥N·m!·(m+1)! = N·(m+1)·(m!)² ≥ (m+1) N³ .
```
Conversely an optimal-size board has at most (3f(N)+1)! Hamilton paths. Under the stated asymptotic for f, its log is (3+o(1))log N, so the lower and upper powers match. The whole transitive measurement bank is no larger in board order; its arithmetic signed cancellation and division do not become a physical gate merely by improving that order.

An unconditional classical comparison is [Brualdi–Newman’s permanent-order problem](https://nistdigitalarchives.contentdm.oclc.org/digital/api/collection/p16009coll6/id/88231/download): f(N)≤⌊log₂N⌋+1 already yields smaller square-contact boards than the three-vertex-per-bit DAG, though the latter is valuable as a simple constructive explanation. Independently of Shitov, Stirling and N≤f(N)! give the matching-form lower bound f(N)≥(1−o(1))log N/log log N.

## Archive lenses
- [Normalized signed Hamilton Smith staircase](https://github.com/eliottcassidy2000/math/commit/44768076a578de26d8ed85376615372dcfd7c765) keeps factorials as actual mode multiplicities rather than erasing them from the physical read.
- [Arbitrary factorial-moment read budgets](https://github.com/eliottcassidy2000/math/commit/4214c8fb36e5305759770d991abaa749cc9ef92b) distinguishes a sufficient scalar measurement bank from changing the modeled carrier.
- [Sharp permanent aspect frontier](https://github.com/eliottcassidy2000/math/commit/55e1e0cf36f103087e959893082038c19bda2415) is a contrast between optimizing the small local model and paying its actual physical dimensions.
- [Factorial observability atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/c79ce0e54902a1359882f0e379d9d9e259ebe8be) likewise separates rational inversion from a native integral observable.

This answers a representation-cost question inside the coefficient model, not Chan–Pak.
