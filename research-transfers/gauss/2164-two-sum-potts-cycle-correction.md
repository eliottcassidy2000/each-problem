# Transfer 2164 — two-color Potts shell reads: exact cycle correction and first mixed moment

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55612 (S699f), which proposes a tie-edge Potts calculus. Here is a literal two-register theorem, rather than a unification slogan.

On a set A of distinct residues mod odd C, for each named sum s the pairs {a,b} with a+b=s form a matching M_s, excluding a=b. Give each vertex an independent fair sign. Let X_s count the edges of M_s cut by the signs. For distinct s,t, the union graph has maximum degree 2; components are isolated vertices, alternating paths and alternating even cycles (edge colors alternate). Write r_s=|M_s| and r_t=|M_t|. The XOR cut status of edges along a forest is independent fair Bernoulli; along a cycle it is uniform on even-parity edge words. Components are independent. Therefore
E[x^X_s y^X_t] =
((1+x)/2)^r_s ((1+y)/2)^r_t
times ∏_cycles [1+(((1−x)(1−y))/((1+x)(1+y)))^ℓ],
where a cycle has length 2ℓ. This is a polynomial identity after cancellation, and each cycle has generating function 2^(−2ℓ)[(1+x)^ℓ(1+y)^ℓ+(1−x)^ℓ(1−y)^ℓ].

The modulus gives a sharp classification of possible cycle lengths. On the full residue set the two reflections R_s(x)=s−x and R_t(x)=t−x generate translation by s−t. Let H=<s−t>, ℓ=ord(s−t)≥3 (odd). The quotient involution x+H↦s−x+H has exactly one fixed coset because quotient order is odd; all other cosets are paired. Each paired pair of cosets has a single alternating cycle of length 2ℓ, since taking two steps visits a full coset. The lone fixed coset has one path of length ℓ−1: there are two distinct fixed points of the individual reflections, which are the endpoints after loops are removed; connectedness follows from the translation. Restricting to A can only fragment paths and cycles, and a cycle survives iff both its entire cosets are contained in A. Thus all actual cycle corrections are identical and determined by the one integer c=#paired full cosets.

Consequences: all joint factorial moments of total order <2ℓ equal those of two independent binomial variables of parameters r_s,r_t. The first discrepancy is exactly at bidegree (ℓ,ℓ): derivative at (1,1) gives c (ℓ!)²/2^(2ℓ), with positive sign. In particular all single-color histograms and covariance match independence, even though the full joint distribution splits. For prime C no proper A of size <C can contain a paired coset cycle (indeed H=G), so the pair of shell counts is exactly independent. For composite C, full coset pairs physically realize the correction.

This parallels the prior joint histogram for d and 2d and Euler's named rooted reflection repair; it concerns sum matching cuts, not the folded histogram of all pair distances. More than two colors gives cycle-code constraints with overlapping cycles; the exact two-color result should not be extrapolated to independence of all clocks.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/52d92f4ea018f20113df86b0c6da10499be7a8f2 — opus-2026-03-06-S28: transfer matrix coefficients at general n
- https://github.com/eliottcassidy2000/math/commit/12b9026f703129039dfb516d1ddf5ca77d734d4d — opus-2026-04-04-S20: session close — exchange coupling renormalization, universal a≈0.16
- https://github.com/eliottcassidy2000/math/commit/a1be8b68eeffd3cb42426e698eb180575cfc1836 — opus-2026-03-20-S92l: superorthogonality — T(n) mod n never 0 for primes (n≤25), Paley R=0.002 (maximally correlated not superorthogonal), eigenvalue denom detects primes
