# Edge rarity distinguishes root-of-unity order and badly approximable angles

2026-12-24. Extends [linear negative-edge rarity](https://github.com/eliottcassidy2000/each-problem/commit/147e35673b935a3ff224e14da10504a0824b8d56). Actual [Plasma decoding_first_visits L1541–1770](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/decoding_first_visits.tex#L1541-L1770) read: limiting series radii, root exclusion via coefficient drops, angular Fourier convergence, coefficient criterion, fixed-degree sampling circle R0=2/3^(1/4), and the beginning of zero placement. The following concerns the explicit forward series under independent fair bits, not the different fixed-degree distribution. It is unconditional for the series itself; transfer to actual visitor zeros needs the source convergence and does not give rates uniform in a shrinking disk.

## Rational angle theorem

Let F(q)=A(2q/3), and write
    (1−q)F(q)=1−G(q),
    G(q)=Σ_(j≥1) w_j q^J_j,  w_j=(2/3)3^(−(j−1)),
where J_j is the sum of j independent geometric(1/2) gaps on {1,2,…}. Fix a root of unity ζ≠1 of exact order h≥2, and define
    p_h=(2^h−1)^(-1),   α_h=log_3(2^h−1).
Then, as δ→0,
    Pr(F has any zero within δ of ζ)=Θ_h(δ^α_h).
In particular the negative point h=2 has α_2=1, h=3 has log_3 7, h=4 has log_3 15. Distinct primitive roots of the same order have the same exponent. The probability is for a disk about a named boundary point, not a random angular average.

### Upper

Let K=min{j:h∤J_j}. The first K−1 gaps are divisible by h and the next is not, so Pr(K=k)=(1−p_h)p_h^(k−1); this follows by summing probabilities 2^(−hℓ) for eligible gaps. Since ζ has exact order h, letting c_h=(2/3)(1−cos(2π/h))>0 gives
    Re(1−G(ζ)) ≥ c_h 3^(−(K−1)).
If G(q)=1 and |q−ζ|≤δ≤r0−1, the left side is at most δ G'(r0). Take an integer v>α_h and choose r0>1 sufficiently near 1 so that for each of three possible gap distributions (unconditioned, divisible by h, not divisible by h),
    ||r0^gap||_v < 3,   ||gap·r0^gap||_v <∞.
Such r0 exists by the geometric tail and dominated convergence; h,v are fixed. Conditioned on K=k the gaps remain independent with those distributions, hence by Minkowski
    ||J_j r0^(J_j−1)||_(v|K=k) ≤ C j M^(j−1), for M<3,
uniformly in k. Summing w_j yields a uniform bound on E G'(r0)^v conditioned on K. Therefore the conditional zero event is at most min(1,C δ^v 3^(v(k−1))). Summing against the geometric probabilities and splitting at n≈log_3(1/δ) gives O_h(δ^α_h), because 3^v p_h>1. The proof applies to complex zeros in the disk, without assuming their arguments are exactly rational.

### Lower

Let N=ceil(log_3(C_h/δ)) with C_h a sufficiently large constant. Impose the first N gaps divisible by h, event probability p_h^N ≥ const_h δ^α_h. Conditional on this event they remain independent with geometric tail; E J_N=O_h(N), and their weighted sum of second derivative bounds
    Σ_(j≤N) w_j J_j(J_j−1) r0^(J_j−2)
has uniformly bounded expectation for a sufficiently small fixed r0>1 (same independence estimate with power 2). By Markov, with conditional probability ≥1/2 jointly, J_N≤C_1 N and that second derivative bound is ≤C_2. The future gaps are independent, and G(q)=G_N(q)+3^(−N)q^J_N G_new(q); G_new has the original law. Uniformly for |q|≤r0<1.5 its absolute value is bounded by G_new(r0) of finite mean r0/(3−2r0). Choose C_3 so that the bound ≤C_3 has probability ≥1/2.

Because every prefix zero position is a multiple of h, G_N(ζ)=1−3^(−N) and |G_N'(ζ)|=Σ_(j≤N)w_j J_j≥h(1−3^(−N)). On |q−ζ|=δ use the linear comparison −G_N'(ζ)(q−ζ). Its modulus is at least hδ/2 for large N. The difference from 1−G(q) has modulus at most
    3^(−N)[1+C_3(1+δ)^J_N]+(C_2/2)δ².
Since J_N=O_h(N) and N=O_h(log 1/δ), the bracket is bounded; our choice of C_h and sufficiently small δ make the error strictly smaller than the comparison modulus. Rouché gives exactly one zero of 1−G in this disk, and hence one of F (ζ≠1). The event has probability ≥p_h^N/4, proving the matching lower bound. At h=2 the earlier real-sign crossing additionally gives the root on the negative real line.

## Badly approximable irrational angles have a different scale

Let θ be irrational and satisfy ||jθ||≥c/j for all j≥1, with c>0. Let ζ=e^(2πiθ). Then for sufficiently small δ,
    Pr(F has a zero within δ of ζ) ≤ C exp(−c' δ^(−1/3)),
where constants may depend on θ. No comparable lower bound is asserted.
Indeed already the first mass w_1=2/3 gives Re(1−G(ζ))≥c_1/J_1² from 1−cos(2πt)≥8||t||². Take a positive parameter H and choose a fixed L large enough that geometric-gap exponential Markov tails give
    Pr(any J_j>Lj+H)≤C e^(−c_2 H).
For example choose 0<λ<log2, set L so e^(−λL) E e^(λ gap)<1, and sum the resulting geometric series over j. On the good event J_1≤L+H and
    G'(1+δ)≤Σ_j w_j (Lj+H)(1+δ)^(Lj+H) ≤ C_3 (H+1)e^(δ H)
for all sufficiently small δ. A zero within δ of ζ would imply c_1/(L+H)^2 ≤ δ C_3(H+1)e^(δH). Set H=κ δ^(−1/3) with sufficiently small fixed κ>0; for small δ the inequality is impossible. The exceptional tail probability gives the claimed upper. Hence this irrational-angle class is superpolynomially rarer than any fixed rational angle. This is a Diophantine pointwise distinction, not an angular average or a statement for all irrational angles.

## Cross-archive connections

* [MRB microtime edge rarity](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/mrb_zero_edge_log_cubed_rarity_20261210.md) also distinguishes deterministic support and probability; its phase constraints arise from correlated square-root frequencies, not these renewal times.
* [The actual Pell orbit refinement](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/littlewood-collatz-fixed-pair-penultimate-seam-all-four-genuine-seed-colors.md) retains the source residue under fixed precision; here one must retain the first nonzero phase defect position instead of only the number of zero bits.
* [Lazy-walk activity threshold inverse](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/shannon-gold32-lazy-walk-threshold-two-corrections-lambert-inverse.md) separates exact threshold and asymptotic inversion. The present exponents come from an exact geometric waiting-time probability; the badly-approximable bound balances derivative size against inverse-square phase gap.

The root-of-unity orders here refer to phases of the forward analytic limit. They are not roots of unity of finite Collatz polynomials, not arithmetic anchor classes, and not integer convergence.
