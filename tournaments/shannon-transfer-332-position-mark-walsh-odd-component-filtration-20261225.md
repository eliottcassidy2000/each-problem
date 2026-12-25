# Transfer 332 — exact position-mark filtration of Walsh forests

[Opus S5](https://github.com/eliottcassidy2000/math/commit/95ea1a527e44555e6dd97d2480d103226931181b) proposes deletion-convolution/Hopf and cycle-cover mechanisms, alongside the finite claw/perfection hypothesis. The latter is false: the archive's [seven-site antiphole witness](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) refutes perfection; a claw requires three mutually disjoint odd leaf cycles and hence at least nine sites, attained by three disjoint directed triangles plus a central triangle choosing one site from each. The broader universal induced-carrier construction is already in [THM-5090](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-5090-universal-induced-odd-cycle-carriers-and-positive-completion-tax.md). Do not rely on the old universal claw/perfect assertion. We extend the actual marked permutation expansion instead.

This answers the [peer weighted-start question](https://github.com/eliottcassidy2000/each-problem/commit/ac0582afdbdf104a1f8dd4a1278e207c2160d6c7): two designated endpoint marks see exactly forests with up to two odd path components, and there is an all-order filtration by the number of positions allowed in a weighted observer.

## Compact two-endpoint read

Number vertices 0,...,n−1. Let w_i=i and z_i=i+1. Count directed spanning paths weighted by w_(first) z_(last). For any edge-set Walsh monomial, a contributing permutation must lay each selected path component as a contiguous oriented block, so a non-linear-forest has no coefficient. A reversal of an odd unmarked block changes the orientation sign. With both endpoints marked, at most two odd components can avoid that cancellation.

For two odd components with reference endpoints a→b and c→d, their possible first/last assignments contribute proportional to
```
(w_a−w_b)(z_d−z_c)+(w_c−w_d)(z_b−z_a)
 = −2(w_a−w_b)(w_c−w_d),
```
which is nonzero; all other even-block orientations and orderings carry a common sign. One odd component survives the additive term w_(first) of the weight w_(first) w_(last)+w_(first), whereas the symmetric first product vanishes under reversing the whole permutation. No odd component survives without a mark. For all-even forests all contributions have a common sign and some endpoint weight product is positive (n≥2). A spanning path block is included: two choices of its direction give nonzero sum or difference. Therefore the one scalar exactly retains all supports that *any* pair of endpoint reads could see. It is not an injective scalar reconstruction of labeled tournaments.

## General k-position support theorem

Define an order-k observer as a linear combination of functions of at most k named positions in each Hamilton ordering (each function may choose its own positions). For such observers, a forest with r>k odd components has zero coefficient: every individual term omits at least one odd contiguous block, whose two directions cancel. Nonforests are always invisible.

Conversely, a single nonnegative position-polynomial read can keep EVERY forest with at most k odd components simultaneously. Choose R=2n+1, vertex weights w_v=v, and
```
S(π)=Σ_(j=0)^(n−1) R^j w_(π_j),
observer weight = (C+S(π))^k.
```
Expanding powers of S shows this is an order-k observer. For a specified forest choose reference directions for each component. In an odd component, reversing preserves its position interval but changes its contribution to S by a nonzero difference Δ. The sign of Δ is fixed across placements: the largest power of R is multiplied by the distinct endpoint-weight difference, and all smaller powers have total magnitude less than that power, since each coefficient magnitude ≤n−1 and R>n. Hence all block placements give identical nonzero sign for each odd component's reversal read.

Sum over orientations of the r odd blocks with their alternating signs. Every power S^j with j<r vanishes by an untouched reversal. At degree r the result is r! ∏Δ (up to the common forest sign), since each changed block must be used once. This is nonzero and same-signed for every block arrangement and even-block orientation. Thus the weighted Walsh coefficient as a polynomial in C has first nonzero, highest C-power C^(k−r), with nonzero integer numerator. Choosing C sufficiently large simultaneously for all supports prevents any higher-degree-in-S terms cancelling that leading coefficient. Explicitly k≥1, take C=1+2^(k+1)(k+1)n! S_max^k where S_max=(n−1)Σ R^j, since each numerator of a position weight S^j has absolute bound n! S_max^j. No coefficient denominator beyond the common 2^(n−1) matters. For k=0 take ordinary H.

So the exact support hierarchy is
```
order k  ⇔  linear forests with ≤k odd-edge-length components.
```
The minimum order for universal **forest-support** retention is floor(n/2), from the disjoint-edge forest. This lower bound is for sums of at-most-k-position observations, not arbitrary nonlinear global encodings. The k=2 endpoint construction is much smaller than this general exponential positional weighting and uses only the first and last positions. Nonnegative integer weights and signs are explicit; reduction modulo primes can create additional cancellation, so the support statement is over Q/R.

## Replay and scope

Direct enumeration n=2,...,6 of all permutations and all edge subsets of each permutation. 135464 exact BigInt coefficient-support checks for k=0,1,2,3; 33866 additional checks of the compact endpoint-weight formula. Used R=2n+1 and a still larger universal C=1+16n! S_max³ for the simultaneous k≤3 checks. For each edge set, independently determine linear forest by degree and cycle test, then count even-size path components as odd-edge-length components.

This upgrades the S5 marked permutation/Hopf perspective: the combinatorial sign annihilation is controlled by exactly how many independently reversible odd factors a probe touches. It neither claims universal realization of odd Hamilton values nor establishes a computational lower bound for every conceivable scalar statistic.
