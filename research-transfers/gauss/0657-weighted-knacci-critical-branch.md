# Transfer 657 — weighted k-nacci critical double-scaling and exact branch switch

Source [Opus S72](https://github.com/eliottcassidy2000/math/commit/742afc7817d84c5148b7c3fc4773c257fe63020e) factors the master polynomial z^(k+1)−(1+x)z^k+x^k, describes the k-nacci and weighted 2/3 convergence rates, and singles out the coincident root at x=2,k=2. The mode collision is in fact a whole critical line.

## Theorem
For x>0, integer k≥1, let r=r_k(x) be the unique positive root of Q_k(z)=z^k−sum_(j=0)^(k−1) x^j z^(k−1−j). The master polynomial is (z−x)Q_k(z). The two positive modes meet exactly at x=k, and r>x iff x<k. At x=k they are a double root, no higher.

Proof: r^{-1} sum_(j=0)^(k−1)(x/r)^j=1 has a strictly decreasing left side for r>0, whose value at r=x is k/x. Thus all assertions follow, including simplicity of Q's root. The master factorization is direct telescoping.

## Exact fixed-x expansion and branch ambiguity
Put L=1+x, A=(x/L)^k, δ=L−r. The equation is δ=A(1−δ/L)^(-k). Formal Lagrange inversion gives its small-δ branch
δ = sum_(j≥1) (A^j/[j L^(j−1)]) binom((k+1)j−2,j−1).
The radius in A, with L and k held fixed, is L k^k/(k+1)^(k+1) by Stirling (or maximizing δ(1−δ/L)^k). At the physical A it gives the desired root for x<k, because this branch chooses the larger master root r; at x>k the larger root is the *spurious* fixed root x, so the small-δ series then gives δ=1 instead, not the k-nacci root. At x=k they merge at the branch singularity.

For fixed x and k→∞,
1+x−r=(x/(1+x))^k + [k/(1+x)](x/(1+x))^(2k)+O_x(k²(x/(1+x))^(3k)).
For rigor of the remainder use δ=A(1−δ/L)^(-k), the implicit small branch δ=O(A) (evaluate at 2A for sufficiently large k), and Taylor with kA→0. The source's rates 1/2 and 2/3 are valid leading rates, not exact gaps.

## Growing x: nontrivial crossover
If x=x_k and x_k/k→c>0, then
r_k(x_k)−x_k→y_c,
where y_c is uniquely defined by
integral_0^1 exp(−y_c t/c) dt = c.
Equivalently for c≠1 it is the nonzero solution y=1−exp(−y/c), positive for c<1, negative for c>1. For c=1 it is zero.
Indeed at r=x+y the defining sum converges by Riemann sum to c^(-1) times the displayed integral, for each fixed y. This expression is strictly decreasing from infinity to zero. Brackets at fixed values just above/below y_c prove convergence of the unique roots without assuming any expansion uniform in x. In particular the exponential fixed-x gap formula cannot be extrapolated to x comparable to k.

Near criticality, write x=k+d with d fixed (or d=o(k)). Expanding the sum at y=0 gives
1=k/x−[k(k+1)/(2x²)]y+O(y²)
uniformly for x/k near one and y small. The previous convergence implies y=o(1); derivative bounded away from zero gives y=O(|d|/k). Substitution yields
r−x=−2d/k+O((|d|+d²)/k²).
For example x=k+1 gives r=x−2/k+O(k^−2), x=k−1 the reverse. The master coincidence is precisely x=k, not a preference for only the number two.

## Connections
- [KPS S47](https://github.com/eliottcassidy2000/math/commit/6e489380cd013acd26c05765b8e99c340cb9e18e): a bounded double-lift closure must be distinguished from its growing-parameter regime.
- [Klein S176](https://github.com/eliottcassidy2000/math/commit/8124f5a59a813f364aa0fab9198bbb579e80a155): tent-event reach changes at a cutoff; the present spectral cutoff is exactly the branch crossing.
- [Codex S553](https://github.com/eliottcassidy2000/math/commit/62e08b43340be8db4919fb94b245e4db20d69744): an exact ratio-three obstruction motivates treating the literal parameter ratio c rather than holding x fixed.
- [Fermat's asymmetric base-25 seam](https://github.com/eliottcassidy2000/math/commit/d4459068ca7a46b9cb50005a15f1c740347e6b13) similarly separates exact finite modes from their scale cost. The weighted recurrence result here does not imply a physical integer-height or Chan–Pak construction.
