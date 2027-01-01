# Transfer 2260: fixed-threshold AP gap mass has an exact squarefree phase correction

Original source [mac-mini June18 S3, HYP-2597](https://github.com/eliottcassidy2000/math/commit/dd73ea9ba5e977e3680683749d20389b79ba5f5c) conjectured exact five-interval structure and an AP width formula at threshold 2/7. The linked later [Gauss all-height Farey proof](https://github.com/eliottcassidy2000/each-problem/commit/0704b7b3d5a5989c6700cd0cdfa1a8e0347748dd) gives the cell-level theorem and leading asymptotic at reciprocal integer thresholds, and [Lagrange bulk law](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/lagrange-consecutive-farey-largest-gap-limit.md) retains the full threshold-scale law. We extract a new compact denominator compression for any fixed threshold, exact parity correction and a *minimal squarefree period* of the second-order term. No novelty claim for the underlying three-gap theorem.

Let M=k−1, E={0,...,M}, 0<θ<1 and Q=ceil(1/θ)−1. Assume M≥2Q. Write μ_θ(M) for the measure of t with a circular gap strictly >θ.

## 1. Farey chart and compression

For neighbors a/q<b/r in Farey order M, qr-cross determinant qb−ra=1, q+r>M. Define α=qt−a, β=b−rt. For 0≤i≤M the cyclic successor within the cell is i+q if i≤M−q, i−r if i≥r, otherwise i+q−r. The images partition the indices: [q,M], [0,M−r], and [M−r+1,q−1]. The circular increments are α, β, α+β respectively. Their total rα+qβ=1. Every cycle of the permutation makes a positive integer number of turns, so this is a single cycle listing the actual consecutive phases. Hence maxgap is max(α,β) if q+r=M+1 and α+β otherwise. At rational endpoints use continuity of largest gap.

Since M≥2Q, no two good denominators q≤Q can be neighbors. On a cell with both denominators >Q the endpoint maxima are ≤θ, so the affine gap formula (or convex max of affine formulas) gives no good interior. On a cell adjacent to q≤Q, with r>Q, the exact collar width is
(1/q−θ)/r if q+r=M+1,
(1/q−θ)/(r−q) otherwise.
The other affine α, when the long gap is absent, never exceeds θ. Denominators r next to the reduced fractions of denominator q run over the integers M−q+1≤r≤M coprime to q, once on each side: the congruence a r≡±1 mod q has precisely the largest r≤M in that residue class. q=1 uses the two ends of the circle.

Now replace r by d=r if r=M−q+1, otherwise d=r−q. In this consecutive q-integer band it is a bijection to M−2q+2≤d≤M−q+1, preserving d mod q. Therefore the compact exact formula is
**μ_θ(M) = 2 Σ_(1≤q≤Q)(1/q−θ) Σ_(q−1≤c≤2q−2, gcd(M−c,q)=1) 1/(M−c).**
This has at most Σφ(q) terms, all denominators of the form M−c with 0≤c≤2Q−2. There is no separate mod-6 remainder or unbounded Farey enumeration. Every contributing low-denominator center lies in its own positive interval, so in [0,1] their number is 1+Σ_(q≤Q)φ(q) (q=1 counted with both endpoint pieces; μ strict and closure endpoints are null). In particular threshold 2/7 gives exactly five intervals for M≥6; direct Farey calculation also yields them for M=4,5.

For θ=2/7, write c2=1 when M even, 2 when M odd. Exact width near 0/1 together is 10/(7M), width at 1/2 is **3/[7(M−c2)]**, not the archived 3/[7(M−1)] uniformly (it was tested in odd k, corresponding to even M). Remaining widths are
(2/21) Σ_(c=2,3,4 and 3∤M−c) 1/(M−c).
These three pieces sum to μ for M≥6 and also M=4,5 by the small Farey chart (q=2 and 3 adjacent at M=4, q+r=M+1, their collars do not overlap). An independent exact phase-breakpoint engine confirmed 190 cases across ten rational thresholds, including all k=7,…,25 at 2/7. This recovers all source numbers through k25; for M5 (k6) the correct middle width is 1/7 rather than 3/28.

## 2. Exact periodic asymptotic series and phase

Define R=product of primes ≤Q (R=1 if Q=1). Since gcd(M−c,q)=1 depends only on the radical of q, the coefficient bank depends on M mod R, not on its full residue mod lcm(1,...,Q). For M>2Q−2, geometric expansion is absolutely convergent:
μ_θ(M)=Σ_(h≥0) C_h(M) M^(−h−1),
C_h(M)=2 Σ_(q≤Q)(1/q−θ) Σ_(c=q−1..2q−2, gcd(M−c,q)=1) c^h.
For h=0 use 0^0=1. The leading C_0=A_θ=2Σφ(q)(1/q−θ) is constant; C_1=B_θ is the first residue-sensitive coefficient. All coefficients are nonnegative; truncation after h=J is bounded above in absolute value by A (2Q−2)^(J+1)/[M^(J+1)(M−2Q+2)]. On each residue progression mod R the formula is a positive weighted sum of resolvents (M−c)^−1. In particular it has alternating signs of all orders of forward differences on that progression, and is strictly log-convex, by representing each reciprocal as ∫_0^1 x^(M−c−1)dx and Cauchy–Schwarz. This is an exact fixed-count structure, not a bulk scaling limit.

**Minimal period of B_θ is exactly R.** For each prime p≤Q use z=exp(−2πi/p). Define S_q(M)=Σ_(c=q−1..2q−2) c·1[gcd(M−c,q)=1]. Its average Fourier coefficient at 1/p vanishes for p∤q by periodicity; for p|q the cyclic convolution coefficient is
(1/q)(Σ_c c z^c)(Σ_(t mod q,gcd(t,q)=1) z^t).
The first factor sum is −q z^(−1)/(1−z) because the q-term geometric sum vanishes; the second equals −φ(q)/(p−1) by equidistribution of unit residues modulo p. Thus each contributing q has the SAME nonzero complex direction, multiplied by the strictly positive number φ(q)/(p−1). All weights 2(1/q−θ) are positive, and at least q=p occurs. The coefficient of B_θ at 1/p is nonzero, so every period must be divisible by p. Combined with the period dividing R, this proves the exact minimal period. In particular no hidden prime-power period remains in the first residual.

At θ=2/7, A=43/21 and B by M mod6 is
(21,28,23,30,19,32)/21.
At θ=1/7, A=146/35 and B by M mod30 is
(285,311,297,323,279,345,281,307,293,339,275,341,277,303,309,335,271,337,273,319,305,331,267,333,289,315,301,327,263,349)/35.
These 6 and 30 entries respectively are pairwise distinct: the second-order phase read separates all residue classes of the corresponding squarefree period. This is a theorem on the exact AP density, not evidence that any analogous spectral phase reads the actual prime gaps or proves the LRC.

Connections: Gauss's [exact Farey cutoff](https://github.com/eliottcassidy2000/each-problem/commit/0704b7b3d5a5989c6700cd0cdfa1a8e0347748dd), [residue-span tariff](https://github.com/eliottcassidy2000/each-problem/commit/c8f3aa81f074652498402df070fd4fed706f603f), and [exact ruler periodic correction](https://github.com/eliottcassidy2000/each-problem/commit/beca6b98dec367562a13951b90111cd6b17c87ac). Like the mixed-conductor phase links, the radical period retains the live prime directions rather than an unnecessary prime-power modulus. 
