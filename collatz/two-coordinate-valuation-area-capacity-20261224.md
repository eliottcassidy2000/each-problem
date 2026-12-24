# Collatz: valuation-stratified two-start capacity includes all slope ties

Builds on [the single-gap viability fence](https://github.com/eliottcassidy2000/each-problem/commit/0717a3a1e0339dcd7e0ecb08a32922f431fb6379) and [Ramanujan's optimal two-sided area prefix](https://github.com/eliottcassidy2000/math/blob/7f493eeefeb253eb7aa1abc578871b6b9e99a737/research/ramanujan-collatz-optimal-early-area-decision-prefix.md). The single fixed-gap clock has an exceptional deterministic hold after equality of slopes. If we can pay for *a second low-bit coordinate*, there is an exact average over gaps with any specified valuation, including every subsequent tie. No independence is asserted for a selected bank.

Let x be a starting integer, y=x+Delta another. Fix m maximum observed mismatch signs and target area a. At j mismatch signs let S_j be the signed difference count and A_j=sum_{i<=j}|S_i|. Set

    U_j=A_j+(m-j)|S_j|+(m-j)(m-j+1)/2.

U_j is the exact maximal final area over all m-sign completions and is decreasing along a sign path. For a pair with observed A_obs>=a by its original stop with at most m mismatches, every prefix of that pair (capped at m signs) satisfies U_j>=a. Even if the original stop has already occurred before this read, adding more mismatches can only increase the area.

## Exact valuation conditioning under the two-coordinate Haar law

Work modulo 2^h with h>v>=0. Choose x uniformly, and Delta uniformly among residues of valuation v. The pair (x,y) is equivalently uniform among pairs with low v bits equal and bit v different. The parity-word bijection preserves this prefix relationship: agreeing modulo 2^v means the first v parity bits agree, and a difference of valuation v means the (v+1)-st parities disagree. Conditional on those two prefixes of length v+1, both remaining parity words are independently uniform, because the parity-word bijection is triangular and invertible on each cylinder.

Thus the first mismatch sign is fair; among the following h-v-1 ordinary bits the mismatch indicators are iid Bernoulli(1/2), and their signs are fair and independent of all indicators. This holds even when the relative odd counts return to equality. It is *not* true that the corresponding waiting times are independent if a whole fixed Delta is imposed.

Define p_{m,j}(a)=Pr(U_j>=a) in a fair sign walk. With n=h-v-1 the exact conditional density of the h-bit viability event is

    P(h,v;m,a) = sum_{l=0}^n binom(n,l) 2^(-n) p_{m,min(m,1+l)}(a).

For h<=v there is no mismatch yet, so the event has probability one whenever a<=m(m+1)/2. This formula includes all slope ties. It reduces the two-sided parity state to a binomial clock and the same reflected-walk area kernel, not a synthetic independent waiting model for one fixed gap.

## Finite integer bank capacity and rare-gap theorem

Let x range in any interval of X consecutive integers and Delta in any interval of B consecutive positive integers. Allow arbitrary additional selection conditions (e.g. y<=X, separation, or permanent-component membership) by assigning weights 0<=w(x,Delta)<=1. Let W_v be the total mass of selected high-area pairs with nu_2(Delta)=v. Each (x mod 2^h, Delta mod 2^h) residue cell has at most ceil(X/2^h) ceil(B/2^h) physical representatives. Therefore exactly

    W_v <= ceil(X/2^h) ceil(B/2^h) 2^(2h-v-1) P(h,v;m,a).

This is a fixed read horizon independent of the original correction time, and has no no-tie premise. It pays both low-bit coordinates. In particular it may be useless for a short gap interval B<<2^h. There is no claim of an unconditional lower bound on the selected population.

A second, gap-specific conclusion: write R_Delta for the fraction of x-residues mod 2^h whose prefix remains viable at that fixed gap. It depends only on Delta mod 2^h, and its mean over residues of valuation v is P. For any alpha>0, the number of distinct gaps in the B interval with R_Delta>=alpha is at most

    ceil(B/2^h) 2^(h-v-1) P/alpha.

Consequently a fixed gap with selected high-area mass W_Delta>=alpha*2^h*ceil(X/2^h) must be one of this rare set. A selected bank cannot be assumed to avoid those gaps. To finish a physical extraction we would need either enough total mass over a large gap range or an independent control on concentration in the rare-gap set.

The valuation conditioning can be refined to any fixed low gap residue mod 2^s, for s<=h. Expose the corresponding two named parity prefixes of length s. Conditional on those, future parities are independent. Start the reflected-walk DP at the actual (j,S_j,A_j) and use the binomial clock over h-s remaining bits. Thus even a partial gap bank can trade prefix constraints against independent high-bit clocks, provided both physical coordinates still have enough mass.

## Numerical comparison

For m=64,a=1300, the full fair area tail is about 5.7057218838015965e-6. The exact two-coordinate viability probabilities are:

| ordinary depth h-v | conditional viability |
|---:|---:|
|80|0.0009490297927|
|100|0.0000644890385|
|120|0.00000982683228|
|128|0.00000698603637|
|144|0.00000578452810|
|160|0.00000570807105|
|180|0.00000570573268|

At h=v+160 the exact probability is less than 1.001 times the full area tail and less than 0.0000057081. This improves the h=v+250 tie-free fence *in the two-coordinate, well-filled residue regime*. The difference is not a free improvement for a single fixed gap.

The numerical table uses the exact reflected radius-area count D_j(r,b), recursively adding both transitions to (r+1,b+r+1) and (|r-1|,b+|r-1|). For each j let c_j be the sum over viable states. Then the numerator of P over 2^(n+m) is

    sum_{l=0}^n binom(n,l) c_min(m,1+l) 2^(m-min(m,1+l)).

At m=5,a=10 and 1<=h<=8, enumeration of all 86,870 (x,Delta!=0) pairs in the finite rings verifies all 36 valuation-stratified counts exactly, using actual shortcut orbits and the triangle inequality envelope. At m64,a1300,h-v160, the numerator over 2^223 is 76944645569732166001274702102321366074521403249491862533764672. Integer comparison proves the two displayed bounds.

## Archive lenses

- [Two-sheet fiber fraction](https://github.com/eliottcassidy2000/math/commit/3e6397780eea1406409fb94a60a0810ed2c7483b) distinguishes a central binomial marginal from the actual carrier. Our binomial count follows a literal two-coordinate parity bijection.
- [Balanced two-cluster LRC discrepancy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1191-from-kind-pasteur-2026-06-21-kps-s23-followup-lrc14-pinn.md) identifies the joint distribution as the obstruction to upgrading a one-coordinate proof. Here partial gap averaging restores exact independence only above the specified prefix.
- [Sharp aliasing bound](https://github.com/eliottcassidy2000/math/commit/f467f046a7205aaf3863a2db43550651b893e04b) separates finite-grid discrepancy from a continuous probability. Here exact ceilings describe the grid price, with no unproved small-error assumption on a sparse selected bank.

The next target is a gap-spread theorem for permanent-component pairs, or a direct bound on their possible mass in the rare-gap residues. Neither was obtained here; Collatz remains open.
