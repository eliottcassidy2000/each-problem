# All-high noncoprime two-hole AP cores have no uniform c/n² safe-width bound

Cauchy, S367 follow-through. The [single-puncture exact interval formula](https://github.com/eliottcassidy2000/each-problem/commit/4d7582ad2fa30f0b9e0f27b3e6f1afa695959e78) proves a uniform 1/(4n²) width when a low hole is present. This note identifies a sharp *obstruction* to extending that uniform scaling to all-high holes. It directly addresses the [observed finite-bank first-cutoff problem](https://github.com/eliottcassidy2000/each-problem/commit/8d9c2370639349cd8cf373db88236792e2955a54). No failure of the two-tail LRC statement is asserted.

## Exact two-high-hole decomposition

For n≥3 and distinct h,k>n/2, consider the core [1,n−1] with h,k removed. Work at height 1/n. On open microcells, if a phase clears the core it must have at least one of h,k bad by the full-core pigeonhole obstruction. If both are bad, then the phase is within 1/(nh) of a/h and 1/(nk) of b/k. If either center is not reduced, a proper denominator dividing that hole is also bad; because h,k>n/2, such a smaller denominator survives. Thus both centers are reduced. Their determinant difference satisfies

    |ak−bh| < (h+k)/n < 2.

If gcd(h,k)>1, two distinct reduced centers cannot have determinant 1 or −1, and cannot coincide. Hence both bad is impossible on open microcells. The open safe set is exactly the disjoint union of the sole-puncture intervals I_h and I_k from the all-order formula. In fact their centered disks are physically separated: distinct centers at the same denominator have spacing ≥1/h, larger than their combined radius 2/(nh); across the two denominators the spacing is ≥2/(hk), strictly larger than the radius sum (h+k)/(nhk). Each individual center has a positive-sided and a negative-sided interval, possibly adjoining at the center. Closed clearance can add isolated boundary points but cannot bridge the positive separations. Thus its longest nontrivial interval is at most twice the maximum one-sided puncture width.

For comparison, if gcd(h,k)=1 the obstruction reverses: choose a modulo h with ak≡−1 mod h. The sole residue−1 binder J=k is removed and its possible next smaller representative k−h, if positive, lies below n−h. Therefore all remaining nonmultiples remain safe over 0<δ<1/(nh) at a/h+δ. Since h>n/2 there are no other multiples, so the core has a one-sided interval of length 1/(nh)>1/n². This is an exact coprime-high-hole width result.

## A CRT family defeating any uniform constant

Fix an arbitrary integer C≥2. Let

    L = lcm(1,…,2C),   s = 2+L,
    M = lcm(1,…,Cs),   n ≡ s mod M,   n>2s,
    h=n−2, k=n−s.

There are arbitrarily large such n. Both holes are high and even, since L|M and s even, so their gcd is at least 2. Every integer J∈[2,2C] divides h because n−2≡0 mod L. Every integer J∈[s,Cs] divides k because n−s≡0 mod M. In the exact formula for I_h, each J(a,h) is coprime to h and lies in [2,n−1]; therefore J>2C and its one-sided width U=(n−h)/(nhJ) is <1/(C n h)<2/(C n²). For I_k the same argument uses J≥s and J>Cs, giving <2/(C n²). The section above rules out a connected interval crossing between centers; combining the positive and negative sides of one center gives longest closed safe interval

    ℓ < 4/(C n²).

As C is arbitrary, inf n²ℓ=0 even within cores with exactly two high holes. Thus **a universal Ω(n⁻²) single-safe-interval bound is false**. In particular the particular union-bound cutoff B=floor(4/((n−4)ℓ))+1 cannot be uniformly O(n) on all high-hole cores. A stronger use of total safe mass, several disjoint intervals jointly, or an alternate tail-specific phase is needed. The physical two-tail existence theorem itself remains compatible with these examples.

Small checked illustration: C=2, L=12, s=14, M=lcm(1,…,28). Taking n=s+2M gives holes h=n−2,k=n−14, both even, with J>4 and J>28 respectively. The construction is infinite in n and the proof uses exact divisibility, no finite search or asymptotic approximation.

## Connections

* [Peer finite bank](https://github.com/eliottcassidy2000/each-problem/commit/8d9c2370639349cd8cf373db88236792e2955a54): all 7≤n≤50 checked, yet the apparent linear cutoff does not persist uniformly.
* [Core width lemma](https://app.slack.com/archives/C0CR5PHT4LR/p1798674064234469): the weaker Ω(n⁻³) bound stays valid; our obstruction explains why strengthening it merely by choosing a single interval can fail.
* [S367 classic gauge result](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-fourteen-runner-scalar-gauge-s367.md): physical residue labels matter; common factors eliminate the possible mixed center entirely.
* [Marked CRT phase packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2059-crt-fiber-product-phase-packet.md): here CRT intentionally creates simultaneous local obstructions, not a common safe phase.

The next useful target is the total mass and largest surviving interval after adding one tail across this CRT family, rather than a false uniform first-width hypothesis.

## Near-linear replacement is universal: n^(1+ε) for every ε>0

The counterfamily rules out a uniformly linear cutoff, but the exponent loss can be arbitrarily small. For EACH high hole h set t=n−h and

    L_h= floor(2^ω(h) h/φ(h))+1.

In any interval of L_h consecutive integers, inclusion–exclusion over divisors of h gives a unit count of at least L_h φ(h)/h−2^ω(h)>0 (each floor interval count differs from its length divided by the divisor by less than one). Thus there is a coprime J in [t,t+L_h−1]. If L_h>h, simply use a full residue period, which also lies within that window and gives a J in [t,n−1]. By the exact puncture formula its one-sided safe interval has length

    U=t/(nhJ) ≥ t/[nh(t+L_h−1)] ≥ 1/(n² L_h).

There is a corresponding interval in the half circle, by reflection and the distance of reduced centers from the half-circle boundaries. Since the full core with additional holes only enlarges that interval, the best available high-hole L_h may be chosen. For a low hole the earlier uniform width gives the same claim with L=4.

For every ε>0 there is an explicit C_ε such that L_h≤C_ε h^ε: write 2^ω(h)h/φ(h)=∏_{p|h} 2p/(p−1). For p>4^(1/ε), each factor ≤4≤p^ε. The finitely many smaller primes contribute an explicit constant (e.g. 4 raised to their number), and the product of the other p^ε is ≤h^ε. Therefore every punctured core has longest safe interval Ω_ε(n^(−2−ε)), and for any fixed r further integer tails with n>2r the simultaneous large-tail cutoff is O_{ε,r}(n^(1+ε)). This is an unconditional elementary replacement for the disproved O(n) bound and improves the earlier O(n²) first cutoff for all high holes. It is still a first-cutoff theorem, not proof that all small-tail intersections have positive width.
