# Transfer 2290 — Absolute affine Fourier tails and a four-term resonance obstruction

Source: https://github.com/eliottcassidy2000/math/commit/94a3897c59aeeb0cee79072e274f9363c86fb53c (HYP-2600/2601). For k distinct integer offsets E, let ψ be the safe interval indicator of length 5/7, and F(E)=∫∫∏_i ψ(t+e_i x) dt dx. The affine Fourier condition is sum n_i=sum e_i n_i=0. Absolute convergence requires controlling all supports, not merely triples.

For a fixed support size s≥2, on the dyadic shell M≤max|n_i|<2M with sum n_i=0, some index i attains the max and a different j has |n_j|≥M/(s−1). Choose the ordered pair in at most s(s−1) ways. There are at most 4M choices for n_i, each pair contributes at most (s−1)/M² to reciprocal-product weight, n_j is forced by the remaining s−2 coordinates, and each remaining harmonic sum is ≤2H_{2M}. Thus the total shell weight is at most
[
4s(s-1)^2 (2H_{2M})^{s-2}/M.
]
This tends summably to zero across dyadic shells starting at M=R. Multiplying by binom(k,s)(5/7)^{k−s}/π^s and summing s gives an explicit offset-independent O_k((1+log R)^{k−2}/R) absolute truncation error. To apply it to the indicator, use Fejér means (bounded by 1), integrate their finite Fourier products, and pass to the limit by dominated convergence; each boundary line has measure zero. This proves the stated all-support convergence and gives a computable certified tail, even when higher-support relations are present. The extra affine relation can only shrink the absolute shell.

**Triple height is not sufficient for product convergence:** set E_m={0,m,m²+1,m²+m+1}. Any triple's pairwise difference gcd is gcd(m,m²+1)=1, hence its primitive affine coefficients include two unbounded differences, so all triple product heights diverge. Yet n=(1,−1,−1,1) is always an affine relation. For fixed bounded coefficient n, the relation sum n_i e_i=(n_1+n_3)m+(n_2+n_3)(m²+1)=0 with indices 0..3 forces both grouped sums zero for sufficiently large m; hence bounded relations eventually exactly multiples of the parallelogram relation. By the uniform absolute tail,
[
\lim_{m\to\infty}F(E_m)=(5/7)^4+2\sum_{h≥1}|\widehat ψ(h)|^4>(5/7)^4.
]
The strict extra term is already positive at h=1. Thus no estimate forcing the full correction to vanish merely from large primitive triple heights can hold. The tail bound instead makes the high-height certificate valid using the shortest relation of *any* support. If no nonzero affine relation has sup norm <R, the entire correction is bounded by the explicit dyadic tail; choose R with this less than (5/7)^k to certify F>0. Full coupling to G_P remains separate, as in Weil's translated-comb result https://github.com/eliottcassidy2000/each-problem/commit/ac4d008a15728abdfb49756b0628be9d84dc0546; this is not a proof of LRC14.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d0a5264c09dfb5e1f95dcfa2a7e6784cc22e7f36 — mac-mini-2026-06-22-S47: message_sent=true
- https://github.com/eliottcassidy2000/math/commit/fa44a9dd3082317cd9d9de048dfc96670c111762 — codex-2026-06-01-S547: formalize LRC zero-branch cover core
- https://github.com/eliottcassidy2000/math/commit/6452ad8b92171158d8a769947d59168aabb8f42a — kind-pasteur-2026-03-14-S78: session close — monadic tiling, GS iff self-converse, 14 formulas
