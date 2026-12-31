# S633: The exact denominator boundary of the q-shadow, and colored self-converse bisection

Source: [S633 actual sequence-shadow script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/sequence_shadow_lab_s633.py). Its A(m,6) is a numerical pressure shadow rather than a specified carrier. Here the even-palette shadow has an exact carrier, while the odd-palette substitution has a sharp arithmetic obstruction.

For n≥1 and positive integers q,x set
F_n(q,x)=Σ_{λ odd partition n} q^{E(λ)} x^{r(λ)}/z_λ,
E=(n−r)/2+Σ_{i<j}gcd(d_i,d_j), z_λ=∏d^{m_d}m_d!.
Set F_0=1. The classical counts are A000568(n)=F_n(2,1), SC(2m)=F_m(4,1), SC(2m+1)=F_m(4,2). The existing [low-digit theorem](https://github.com/eliottcassidy2000/each-problem/commit/4687921051aa53527799d4658e6ac5c803f40f29) and [sector first subdominant bit](https://github.com/eliottcassidy2000/each-problem/commit/42d3b904cd7539a332afba47063c8e0b6c568a10) concern even q; this transfer concerns the odd-palette integrality boundary, including the vertex-color register.

## Exact statements

1. If q is even, F_n(q,x) counts isomorphism classes of tournaments with q/2 independent arc colors and x independent vertex colors. Arc reversal carries its color but reverses direction. In particular A(m,6) is the class count with three arc colors.
2. Every F_n(q,x) has reduced denominator a power of 2. If q and x are both odd, its denominator is exactly 2^{v2(n!)}. If x is even, F_n(q,x) is an integer divisible by 2 regardless of q when q is odd. More precisely if q is odd and x≡2 mod4, v2(F_n(q,x))=1, all n≥1. For n≥2, F_n(q,x) is integral iff at least one of q,x is even.
3. For odd q,x the low three bits of the scaled numerator read
n! F_n(q,x) ≡ q^{binom(n,2)} x^n [1+2 binom(n,3)]  (mod 8).
This concerns the numerator on the n! denominator, not the reduced even-q tournament sequence.
4. For even q, let SC_q(n) count self-converse classes of q/2 arc-colored tournaments, with converse preserving colors. Then
SC_q(2m)=F_m(q²,q/2),
SC_q(2m+1)=F_m(q²,q²/2).
The vertex-color parameter is explicit: it records internal pair colors or internal pair colors together with root-contact states. This generalizes the established [ordinary paired-shore chart](https://github.com/eliottcassidy2000/each-problem/commit/54d7b22e596e95d571e0c873f1b14fb8aee36b82), not a new proof of the ordinary classical enumeration.

## Proof

For even q label each arc by one of q/2 colors. Equivalently an unordered pair has q directed-color states, with reversal a fixed-point-free involution. A permutation with an even cycle cannot preserve an underlying tournament (its halfway power exchanges opposite vertices). For any odd-cycle permutation every unordered pair orbit has no endpoint exchange: the number of orbits is E. The independently invariant vertex colors have one choice per permutation cycle. Burnside gives 1.

For arbitrary positive q,x, n!F_n is a polynomial with integer coefficients since n!/z_λ is the corresponding conjugacy class size. Fix any odd prime ℓ dividing n!, and choose an even positive q' congruent to q modulo ℓ^{vℓ(n!)}. The integer polynomial values at q,q' are congruent modulo this power. At q' the Burnside count is integral, hence its numerator n!F_n(q',x) is divisible by ℓ^{vℓ(n!)}. This proves integrality at every odd prime, with no assertion that an odd number of directed pair states has a fixed-point-free reversal involution.

For q,x both odd all summands have v2 = −v2(z_λ). The identity partition has z=n! and uniquely smallest valuation: every other odd partition has r≤n−2, and v2(z)=Σv2(m_d!)≤v2(r!)≤v2((n−2)!)<v2(n!). The last strict inequality follows from the even member of two consecutive integers. For n=1 there is only the identity. The unique smallest valuation cannot cancel, proving the exact denominator.

For q odd and x even, put h=v2(x)≥1. The term valuation is
h r−Σ v2(m_d!)=(h−1)r+Σ popcount_2(m_d)≥1
by Legendre's formula. With h=1 equality requires exactly one part size and its multiplicity a power of two. There is exactly one such partition: odd part n/2^{v2 n}, multiplicity 2^{v2 n}. Hence the unique minimal valuation is one. Together with odd-prime integrality this proves 2. No singularity at n=0 is intended.

For statement 3, after multiplication by n!, every partition of length r≤n−4 has n!/z valuation at least v2(n!/r!)≥3 (four consecutive integers contain a multiple of four and another even integer). The identity and one 3-cycle are the only other odd-cycle types. The latter conjugacy class has size 2 binom(n,3); its edge-orbit exponent is binom(n,2)−(2n−4) and its color exponent n−2. For odd q,x their even powers are 1 modulo 8, giving the formula. At n=1,2 the 3-cycle term is absent.

For 4, the underlying tournament has odd order automorphism group (no involution can exchange any vertex pair), and the color-preserving subgroup is also odd. If an anti-isomorphism exists, the group of all preserving and reversing maps has a reversing involution by Sylow, and all reversing involutions are conjugate by preserving maps (a reversing conjugator can be made preserving by composing with the marked involution). Thus passing to isomorphism of structures with marked reversing involution does not overcount. The involution pairs m internally directed arcs and at most one fixed vertex. Orient each pair by its internal arc, carrying q/2 independent arc color choices per pair. Between two pairs, choose a q-state colored directed winner-winner arc, and another q-state cross relation, symmetric under interchanging pair labels; the involution forces all remaining arcs and colors. With a fixed root its contact to the winner supplies an additional q-state vertex label. Relabel pairs simultaneously, and the winner-winner tournament again excludes every even cycle. Burnside on the m pair labels contributes (q²)^E multiplied by (q/2)^r or (q²/2)^r. This proves the formulas.

## Replay, sources and boundaries

Exact BigInt weighted partition sums n=1..24, q=1..7, x=1..6 checked 1008 combinations. An independent replay n=1..14, q∈{1,2,3,5,6,7}, x∈{1,2,3,4,6,7} checked 504 combinations, no mismatch. The general proof is arithmetic, not extrapolation.

Archive lenses: [the FRACTRAN three-sequence arithmetic counter](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session132_fractran_tournament_recursion_20261031/counting/THEORY.md), [S214 literal anti-arc orbit parity](https://github.com/eliottcassidy2000/math/commit/b8f04ac7d32fc05a447e1be59068d2e344edc670), [Camion pseudoprime residue audit](https://github.com/eliottcassidy2000/math/commit/f002fc425336929fc598f6d304ae4a067d651f6c). The new odd-palette obstruction is different from the previous small-cycle valuation cutoffs: it identifies exactly when the entire q-shadow ceases to be integer-valued, and shows that an even vertex-color parameter restores integrality even without an ordinary directed-palette interpretation. This is not a new Hamilton-spectrum exclusion, not a claimed combinatorial model for odd q, and not a closed recurrence for A000568.
