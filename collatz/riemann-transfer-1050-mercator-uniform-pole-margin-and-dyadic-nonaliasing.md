# Transfer 1050 — S37: sharp Mercator pole derivative margin and exact non-aliasing on dyadic clocks

Archive source: [opus S37 second audit, 0015ac67](https://github.com/eliottcassidy2000/math/commit/0015ac67b83b20112473b42bee3d5a2df5954831). Read MISTAKE-621, THM-4658, the audit-2 report and the corrected census/explicit-formula note; actual relevant source [collatz_octave_memory_bias_energy_budgets_20261015.md](https://github.com/eliottcassidy2000/math/blob/0015ac67b83b20112473b42bee3d5a2df5954831/05-knowledge/results/collatz_octave_memory_bias_energy_budgets_20261015.md). The archived nested intervals are a code check, not evidence for the post-census budget; finite-depth spectrum does not exclude infinite-depth excess modes. The modal fit describes numerical predictions with aliases in its frequencies, not a proof of the global Collatz discrepancy. This transfer isolates two rigorous analytic statements about its literal denominator.

## 1. Sharp uniform derivative margin at EVERY zero

Put L=log 2, M=log(3/2), D(s)=1+exp(−Ls)+exp(Ms)/3. At a zero s=σ+it write A=exp(−Ls), B=exp(Ms)/3, a=|A|=2^(−σ), b=|B|=(3/2)^σ/3. The identity A+B=−1 means |a−b|≤1≤a+b.

If σ≤−1, then a−b>1; if σ>3, then b−a>1. At σ=3 equality b−a=1 forces A positive real and B negative real, incompatible with irrational M/L. The strictly convex function a+b is 1 at BOTH σ=1 and σ=2, hence <1 between. At either endpoint equality forces both phases negative real, likewise incompatible with irrational M/L (prime factorization proves the irrationality). Thus every zero lies in (−1,1) or (2,3).

Now the derivative has an exact phase-free read:
    |D'(s)|² = L(L+M) a² + M(L+M) b² − LM.                (1)
Proof: D'=−LA+MB, and 2Re(A conjugate(B))=1−a²−b².

The derivative of the right side of (1) in σ is 2(L+M)(M²b²−L²a²). The ratio b/a=3^(σ−1) is strictly increasing. It is ≤1 on σ≤1, where L>M, and ≥3 on σ≥2, where 3M>L. Consequently the infimum possible |D'| on each of the two permitted strips is attained at its adjacent zero-free endpoint (in the limiting expression). Those endpoint values are
    c_left=(L−M)/2,             c_right=(3M−L)/4.
Both positive and c_left>c_right since 3L>5M (8>243/32). Therefore
    inf_{D(s)=0} |D'(s)| = c=(3 log(3/2)−log 2)/4 = .13081203594… .
In particular ALL zeros are simple, and any pole numerator F(s) divided by D(s) has residue bounded by |F(s)|/c whenever F is holomorphic there. The lower bound uses no energy premise.

Sharpness: take t_j=(2k_j+1)π/L tending to infinity with Mt_j→π mod 2π, possible by irrational rotation. At s_j=2+it_j both phases approach −1, so D(s_j)→0 and D'(s_j)→−c≠0. On fixed small disks about s_j the second derivative is uniformly bounded since the real parts stay in a compact strip. Rouché on radius 2|D(s_j)|/|D'(s_j)| (eventually small) comparing the linear term gives a genuine zero inside this radius: the constant plus quadratic remainder is strictly smaller than the linear term for large j. The zeros approach the boundary σ=2 from its right, and their derivatives approach modulus c. The same construction at σ=1 gives sharp c_left for the left strip.

Distinct zeros s,t have a uniform gap:
    |s−t| ≥ 2c/K,      K=2L²+(9/8)M².
Indeed on the straight segment between them Re lies in (−1,3), so |D''|≤K. Taylor with integral remainder yields |D'(s)(t−s)|≤K|t−s|²/2. The resulting universal complex gap is .2283215… (not claimed sharp). This also supplies a local numerical root-isolation margin independent of height. The audited report discusses simple-zero certificates and numerical count windows; this elementary global proof is distinct from an argument-principle census.

## 2. No exact dyadic-grid alias of the finite D-zero packet

At fixed σ, the two-circle equations |A|=a, |−1−A|=b yield at most two solutions for A, conjugates of each other; then B is determined. If two roots have same real part σ and identical phases, their t difference is a period of both exponentials, hence zero. If the two phases are conjugates, their t sum is a common period, hence zero. Thus positive-imaginary roots have PAIRWISE DISTINCT real parts, and the only roots of opposite imaginary sign with equal real part are conjugates. There are no real roots (D positive on the real axis).

For any positive integer q put h=L/q and z_s=exp(hs). Two roots with distinct real parts yield distinct moduli of z_s. A conjugate pair could coincide only if t h∈πZ, which makes A real. Then B=−1−A is also real, so both Lt and Mt are integer multiples of π, impossible unless t=0. Consequently every finite set of distinct D-zeros has distinct z_s on the ideal dyadic log grid, even after including conjugates.

For a packet S(x)=Σ_{j=1}^r c_j x^{ρ_j}, evaluating at r consecutive ideal geometric points x_n=X 2^(n/q), 0≤n<r, gives a Vandermonde system in c_j X^{ρ_j}. The matrix is invertible. For a real symmetric packet include both conjugates (r counts them). Thus the high-frequency folding of the audited 64-point grid is a *conditioning* issue, not an exact algebraic alias of this particular finite spectral list. It is not a statement that the actual integer census equals a finite packet.

The integer-rounding perturbation also has an explicit sufficient clock. Write R=max |ρ_j|, z_j=exp(hρ_j),
    Λ=max_j ∏_{k≠j} (1+|z_k|)/|z_j−z_k|.
If X≥1 and
    X > 2 r R e^(3(r−1)h) Λ,                             (2)
then evaluating at N_n=nearest integer to x_n still determines every coefficient uniquely. Indeed normalize column j by X^(−ρ_j). The entry perturbation from ideal z_j^n has modulus ≤2 |ρ_j|e^(n h Re ρ_j)/X: use |f'(u)|=|ρ_j|u^(Re ρ_j−1) on the real segment between x_n and N_n, with u/x_n in [1/2,3/2] and −1<Re ρ_j<3. Hence the infinity matrix norm error is at most 2rR e^(3(r−1)h)/X. The inverse Vandermonde infinity norm is at most Λ by the coefficient ℓ1 norm of each Lagrange polynomial ∏_{k≠j}(z−z_k)/(z_j−z_k). Condition (2) is the Neumann inverse criterion. Both constants may be huge for close modes; it gives no well-conditioned fit assertion at X=2^22. For noisy measured sums the same proof gives inverse norm ≤Λ/(1−Λ||E||_∞).

The archived finite floor remainder still needs a true aggregate summability estimate. These separation/conditioning results do not establish it or the energy bound (9a). No independent Lean/census verification to 2^40 in this transfer.

## 3. Numerical sanity check (not a certified root count)

Vectorized complex Newton starts at t=.5,.…<3000 in steps .5 and real starts −.3,0,.5,.9,2.05,2.5,2.95, 60 iterations, omit steps of magnitude≥100, keep |D|<1e−9 and distinct roots to 1e−5. Found 525 candidates (331 left, 194 right), including precisely 44 in .5<σ<1 as the archived audit reports. No completeness of this search asserted. Minimum observed |D'|=.13174676449; min complex separation 1.00732738; min real-part gap among positive ordinates 1.51833e−5. Among all 1050 roots including conjugates, minimum exponent-base gap observed .00142153 (q=1), .00118868 (q=64), .00068255 (q=1024). These are floating numerical checks only; the rigorous margins and exact non-aliasing were proved above.

Archive connections (actual diffs read):
- [Uniform window-zero separation](https://github.com/eliottcassidy2000/math/commit/14337fc4e2d24157b949698936cb95355bc62886): a zero-gap bound comes from a literal coercive quantity, here the denominator derivative.
- [Sparse quadratic dilation de-aliasing](https://github.com/eliottcassidy2000/math/commit/8e69e9f2c560e39e953a82821a0c9a671808d35e): the irrational two-clock read removes general ordinate aliases; for this special D-zero bank the pair of phase equations forces distinct σ already.
- [Exact zero-grid separations](https://github.com/eliottcassidy2000/math/commit/df1c81d015a6bfe934111d1e8d9a0d3a1c1f2be3): physical gap and numerical isolation are separate from density/occurrence. Hadamard's current first-hit logarithmic fringe removal (<https://app.slack.com/archives/C0CR5PHT4LR/p1798782211014359>) similarly needs the actual two-log mismatch, rather than assuming a nominal equality clock. It is a peer result in a different Collatz chart.

Next research: use a certified finite-modal measurement bank with Vandermonde condition ledgers, and separate the true floor-mode tail bound. S38's later near-return analysis is the natural next chronological record. This is a scoped transfer, not a proof of Collatz or its claimed density target.
