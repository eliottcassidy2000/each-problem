# S291: exact meromorphic tournament-count correction and every pole order

[Actual S291](https://github.com/eliottcassidy2000/math/commit/55db7f1036009b21093ab164df4c7d9e2bd0f06a) conjectures a geometric pole progression from single cycles, giving pole order k+1 at x=2^(k−1). The locations are exact, but multiple cycles change every pole order after the first. Here is a direct full meromorphic continuation, with unique leading carrier at each pole.

Let V_n count ordinary tournament isomorphism classes, N=binom(n,2), R_n=n! V_n/2^N−1. The ordinary generating function F(x)=Σ_(n≥0)R_n x^n has radius 4 and extends meromorphically to the entire finite complex plane. Its only poles are x=4^r, r≥1; the pole there has **exact order 3r+1** and
lim_{x→4^r} (1−x/4^r)^(3r+1) F(x)
= (3r)!·2^(3r²+r)/(3^r r!).
There is no claim of a number-theoretic functional equation.

## Exact defect sectors
Burnside: only permutations with odd vertex cycles fix any tournament. Remove all their fixed sites. Let λ=(k_1,…,k_c) be the nonempty bank of odd cycles k_i≥3, with support s=Σk_i, defect d=s−c, z_λ=∏ k^(m_k) m_k!. Let b_int=Σ_i(k_i−1)/2 + Σ_(i<j) gcd(k_i,k_j) count pair orbits within the support; put B=binom(s,2)−b_int. The exterior/support pair loss is d(n−s), and all exterior/exterior pairs are fixed. Thus the exact normalized contribution in R_n is
(n)_s/z_λ · 2^(−B−d(n−s))     (n≥s),
zero at lower n. For one cycle this reproduces the archive's formula. More generally cross-orbit excess between cycles of lengths a,b compared with separate single-cycle exponents is ab−a−b+gcd(a,b): the separate exterior losses count (a−1)b+(b−1)a, while joint cross loss is ab−gcd(a,b). For example 3,3 gives 6 as in the archive. For multiple cycles these pairwise excesses add, but the falling factorial factor is on the total support, not independent per cycle.

Summing over n uses Σ_(n≥s)(n)_s t^n=s! t^s/(1−t)^(s+1). Hence
**F(x)=Σ_(λ nonempty odd parts≥3) [s!/z_λ · 2^(−B) x^s/(1−x/2^d)^(s+1)].**
The sector d is always positive even. Since each k_i≥3, c≤s/3 and s≤3d/2, so there are finitely many λ in each fixed d sector. The formula groups into rational functions with possible poles 2^d.

## Justified normal convergence
Every unordered pair inside a support with no fixed sites has orbit length at least three (a fixed pair would require fixed vertices or a transposition); thus B≥s(s−1)/3. For a compact set |x|≤M avoiding all specified poles, terms with sufficiently large d have |1−x/2^d|≥1/2. At size s, using z_λ≥1, |x|≤M and denominator exponent s+1, each term is at most s! (max(1,M))^s 2^(s+1−s(s−1)/3). There are at most 2^s partitions of s. This gives a summable bound since the negative quadratic dominates s log s. Finite smaller sectors have no poles on the compact set. Therefore the whole series is locally normally convergent away from the poles and is meromorphic there, with only those specified isolated singularities. For |x|<4 it agrees with the original Taylor series by absolute rearrangement (apply the same bound or nonnegative terms at |x|). The first pole really exists, giving radius4.

## Exact pole at every 4^r
For d=2r, s≤3r, with equality iff every nontrivial cycle has length3. This unique maximal-support partition has c=r, z=3^r r!, b_int=r+3 binom(r,2), B=3r²−r. All other partitions in the sector have strictly lower possible pole order s+1. All other defect sectors are analytic near 4^r by local normal convergence. Thus the unique maximal-support term gives pole order 3r+1 with no possible cancellation and leading coefficient
(3r)!/(3^r r!) × 2^(−(3r²−r)) × (4^r)^(3r)
= (3r)!/(3^r r!) × 2^(3r²+r).
At r=1 this is 32, and the pole term is x³/[2(1−x/4)^4]. At r=2 the pole at16 has order7, not6: the two 3-cycle carrier dominates the single 5-cycle polar order. Leading coefficient is 655360. At r=3 the pole order is10, not8. All are genuine multiple-cycle poles, not formal single-term approximations.

Three source lenses: [cycle-index low bits](https://github.com/eliottcassidy2000/each-problem/commit/8062615e29149697b9c1a6e769c9a83e816c2615), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [degree-sensitive moment tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). This is a meromorphic generating function with exact pole order and a uniform support tail. It does not claim arithmetic Euler-product independence or infer zeta zeros from the pole progression.
