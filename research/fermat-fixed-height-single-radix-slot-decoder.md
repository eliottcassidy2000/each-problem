# S6092 — one bounded-radix slot read recovers every slot read at fixed height

**Proved.** At fixed ordinary Hamilton height N=H(T), a single auxiliary read Z_T(q), with integer q≥3 and q²≥(N−1)/2, determines n=|T| and the entire polynomial Z_T(t). Thus all further slot reads are determined, including the next required read in bridge iteration. There is no need to enumerate the bounded normalized strong host catalogue to obtain this uniqueness. The observation does not recover a tournament, its marked ports, or its prefix backchain register. The bound is sufficient, not asserted optimal.

Sources: [fixed-height SCC fibres](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_terminal_profiles_20261122/SCC-FIBRES.md) and [S6090 slot packing](https://github.com/eliottcassidy2000/each-problem/commit/288846d90a7717b018eb193bd1162b5ca92746d2).

## Degree and parity

The slot packing identity gives Z_T(t)=t^n+2Σ_(j≥1) a_j t^(n−2j), where a_j is a nonnegative integer: a packing with k nonzero odd cycles of total covered size v contributes 2^k t^(n−v+k), with v−k even and positive. In particular a_j=Σ_(v−k=2j)2^(k−1), and Σa_j=S=(N−1)/2 by evaluating t=1. All powers in the polynomial have the parity of n. Padding by a singleton multiplies by t and leaves the deficit coefficient sequence unchanged.

For N=1, Z=q^n gives n immediately. For N>1, positivity and q²≥S imply q^n<Z≤(1+2S/q²)q^n≤3q^n. The intervals (q^n,3q^n] do not overlap for q≥3 (left endpoints open at q=3), so n is uniquely determined by integer comparisons, even when the degree is not supplied.

## Digit read and exact carry at the threshold

Set b=q², U=(Z−q^n)/(2q^(n mod2)). Then U=Σ_(j≥1) a_j b^(floor(n/2)−j), with all coefficients nonnegative and sum S≤b. If S<b, these are ordinary base-b digits. When S=b, either all coefficients are <b, hence also ordinary digits, or exactly one coefficient equals b and every other is zero. In the latter case ordinary base-b expansion has one digit 1 one place to the left. The known coefficient sum S=b distinguishes this carried case from the former. The single digit must be at a positive place; shift it down and replace by b, recovering the unique coefficient vector. Thus the full polynomial, including all lower powers and n, follows from one read.

The bound extends to q=2 whenever q²≥S by the archived complete small SCC catalogue: N≤9, and for attained N=1,3,5 the second-read profile is one ray; at N=9 two rays have distinct odd parts 21 and 9. Therefore the second read determines which ray and its common padding k. Every further read on that ray is fixed, because the only normalized hosts at these heights with distinct slot profiles are the stated small cores (the two order-five H=9 classes have equal slot polynomial as checked below). This q=2 clause uses the small catalogue and explicit polynomial audit, not the radix inequality alone.

## Replay and boundary

Normalized odd-cycle deficit polynomials on 33,867 labelled tournaments at n=1..6 were decoded using q=max(3,ceil sqrt(S)); all recover the original coefficients and degree (max q=5). The replay enumerates directed odd cycles on subsets, recurses on least remaining vertex either uncovered or included in a disjoint cycle, weights each cycle by 2 and adds (length−1)/2 to the deficit. For the two order-five H=9 normalized hosts the polynomial is t^5+6t^3+2t (three triangles and one 5-cycle, H=9). Two triangle components instead give (t³+2t)^2; H=9, and the resulting rays have distinct odd parts at q=2. These data are finite checks; uniqueness for q≥3 is the general digit proof.

The three archive hooks are the thirteen-zero rank collapse, the identical H/Q but different next-slot bridge collision, and the synchronized padding rays. [Cauchy's weighted Lucas digit elimination](https://github.com/eliottcassidy2000/each-problem/commit/e51aeb86ecff55e2f5ae08885dd61c6dab33f253) also exploits marked digit strata; here the known total coefficient mass resolves a possible base carry at the exact threshold. This does not guarantee that a low-slot read suffices uniformly as N grows, nor that a compatible polynomial has the required physical ports. Chan–Pak remains open.
