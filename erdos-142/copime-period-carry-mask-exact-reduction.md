# Coprime-period masks cannot improve robust progression-free gluing

This addresses the physical carry question raised by the [scalar boundary-layer analysis](https://app.slack.com/archives/C0CR5PHT4LR/p1798355207969759). A mask that depends only on a fixed coprime residue of the upper digit cannot beat the cyclic lower-digit packing, if it is required to work for **every** progression-free upper carrier. The theorem isolates a literal obstruction to a modular gluing method. It does not bound adaptation to one actual extremizer, establish either signed mean, or prove the fixed-length asymptotic.

Let m be odd and A⊂{0,…,m−1} be 3-AP-free over the integers. Give each a∈A a mask S_a⊂Z/Q. For an upper 3-AP-free B⊂Z_{≥0}, form

    C_B = {a+mb : a∈A, b∈B, b mod Q∈S_a}.

Let F_A(Q) be the maximum sum of mask sizes that makes C_B 3-AP-free for every B. Factor Q=Q₀Q₁, with Q₀ coprime to m and every prime of Q₁ dividing m (thus gcd(Q₀,Q₁)=1). Then

    F_A(Q) = Q₀ F_A(Q₁).

In particular for gcd(m,Q)=1 the exact maximum normalized mask mass is c₃(A;m), the largest cyclically 3-AP-free subset of the given lower set A. Every dyadic mask period on odd m is subject to this identity, however many parity bits it uses.

## Exact robustness condition

There are no nonconstant APs with equal lower labels unless the upper labels themselves form an AP. If the lower equation is zero over the integers, A forces all lower labels equal. Every other projected AP is a wrap triple (a₁,a₂,a₃) of distinct lower labels with a₁+a₃−2a₂=σm, σ=±1. Odd m rules out a degenerate repeat on the two endpoints. Thus robustness is equivalent to forbidding all modular witnesses

    (u₁,u₂,u₃)∈S_(a₁)×S_(a₂)×S_(a₃),
    u₁+u₃−2u₂≡−σ (mod Q).

For necessity, given one modular witness, take nonnegative integer representatives b₁,b₂ with b₂ arbitrarily large, and set b₃=2b₂−b₁−σ. This lies in the required residue and makes b₁<b₂<b₃. Those three distinct integers are 3-AP-free since their only possible progression would be in this order and the defect is ±1. Nevertheless their three combined sites are a progression. This realizes the failure in an actual upper carrier, not only on a cyclic test chart.

## Affine section and coprime factor removal

First suppose Q=Q₀ is coprime to m. For each c∈Z/Q take the section

    A_c = {a∈A : c−m^(−1)a ∈ S_a}.

A wrap triple in A_c would automatically yield a forbidden witness: its three prescribed upper residues have second difference −σ. Hence each A_c is cyclically AP-free. Summing |A_c| over c counts every permitted mask entry exactly once and gives Σ|S_a|≤Q c₃(A;m). For equality take every upper residue on a fixed cyclic maximizing subset and none elsewhere.

In general view each S_a as a subset of Z/Q₀×Z/Q₁. On section c, prescribe first coordinate c−m^(−1)a mod Q₀ and retain the entire remaining mask T_a^(c) mod Q₁. These ternary masks must be robust modulo Q₁: a violating wrap triple already has the required second difference on its fixed first coordinates, so by CRT it would be a violation modulo Q. Summing their capacities proves F_A(Q)≤Q₀F_A(Q₁). Conversely lift optimal Q₁ masks by all Q₀ residues; their projection alone already forbids any witness. This proves equality, not just a bound.

## Quantitative consequences

For coprime Q, even when masks are not robust, their number of distinct named modular witnesses is at least

    (Σ_a |S_a| − Q c₃(A;m))_+.

Indeed each section has at least (|A_c|−c₃(A;m))_+ wrap triples (remove a vertex per triple). The witnessed incidence includes the three assigned residues, so the same incidence cannot be repeated by different sections. This also explains why low-order occupancy alone misses actual carry avoidance.

If an upper carrier B has residue measure at total variation distance ε from uniform mod Q, the size of a robust masked gluing is at most |B|(F_A(Q)/Q+ε|A|). Thus even strong upper equidistribution cannot buy more than the cyclic-product bound via a coprime robust mask. To beat it within this model requires either a genuinely nonsplit common-prime layer or adapting the mask to B's literal integer triple defects, thereby abandoning universality across upper carriers. The theorem gives no existence result for either route.

## Three archive comparisons

- [The primitive harmonic law](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9656-L9662): the exact residue inversion, rather than a count of classes, yields the identity. Here inversion constructs the sections that carry actual forbidden configurations.
- [Resonance-lattice quotient and full-cycle averaging](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31058-L31064): remove a commuting register by summing complete fibers. Here CRT removes the entire coprime factor without changing the normalized optimum.
- [The skip-energy fingerprint versus fiber-bundle recursion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62243-L62248): correlation is not a faithful carrier. Here modular occupancy gives a useful obstruction only after respecting the named section relation.
