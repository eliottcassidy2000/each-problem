# Transfer S72: the weighted-nacci root has an exact expansion and a critical scaling

Source: [S72 session log and complete handoff](https://github.com/eliottcassidy2000/math/commit/742afc7817d84c5148b7c3fc4773c257fe63020e); actual relevant recurrence derivation in [recurrence_lattice.py](https://github.com/eliottcassidy2000/math/blob/742afc7817d84c5148b7c3fc4773c257fe63020e/04-computation/recurrence_lattice.py) and [self_similar_recurrences.py](https://github.com/eliottcassidy2000/math/blob/742afc7817d84c5148b7c3fc4773c257fe63020e/04-computation/self_similar_recurrences.py), relevant master-polynomial source ranges inspected; other scripts located but not fully reviewed. The fixed x theorem connects to [Hadamard's Mersenne-sector recurrence](https://app.slack.com/archives/C0CR5PHT4LR/p1798774742453299). We derive all terms and a moving x/k transition; not a Collatz proof.

Fix x>0, integer k≥2. Q_k(z)=z^k−Σ_{j=0}^{k−1}x^j z^(k−1−j). Its positive Perron root λ is unique because λ=Σ_{j=0}^{k−1}(x/λ)^j has decreasing right side. Direct multiplication gives (z−x)Q_k(z)=z^(k+1)−(1+x)z^k+x^k. Hence λ>x exactly for k>x, λ=x for k=x, and λ<x for k<x. In particular the root merging is a whole diagonal x=k, not unique in the two-parameter family. At k=2 this does single out x=2. The rational roots 2 and −1 of z²−z−2 are not Galois conjugate over Q.

## Exact convergent series on the k>x branch
Let A=1+x, b=(x/A)^k, ε=A−λ. Then ε=b(1−ε/A)^(-k). For b sufficiently small there is a unique analytic branch ε(b) with ε(0)=0. By Lagrange inversion
 ε(b)=Σ_{j≥1} [binom((k+1)j−2,j−1)/j] b^j/A^(j−1).
The coefficients are positive. The first terms are b+(k/A)b²+k(3k+1)b³/(2A²).
The branch radius in positive b is A k^k/(k+1)^(k+1) (critical point of ε(1−ε/A)^k at ε=A/(k+1)); the coefficient formula also gives that radius by Stirling. For k>x, ε=1 is the larger positive root corresponding to z=x, because A/(k+1)<1. Our physical b is strictly below the critical value, and the analytic small root is exactly the quotient root. At k=x double root is at ε=1. When x is fixed and k→∞, Taylor expansion or bounding the convergent series gives ε=b+(k/A)b²+O_x(k²b³), including both ordinary and weighted nacci. For example x=1 gives the Mersenne hole's spectral delta 2^(-k)+k 2^(-2k−1)+O(k²2^(-3k)).

For the error bound one can use the coefficient inequality binom((k+1)j−2,j−1)/j≤[e(k+1)]^(j−1) for j≥2 (standard binomial bound, weakening constants), so j≥3 terms sum O_x(k²b³) when k b→0.

## Moving parameter window
Let x=x_k, x/k→c∈(0,∞). Define y=λ−x. Then y→Y(c), the unique real solution
 ∫_0^1 exp(−Y(c)t/c) dt=c.
Indeed at a trial λ=x+y with fixed y, the monotone root equation divided by k has left side→c and right side the displayed Riemann sum. The integral decreases strictly from infinity to zero as y varies on R, so bracket root by two fixed trials around its unique solution. This covers the extraneous-root merger at c=1 cleanly: Y(1)=0. For c≠1, equivalently 1−Y=exp(−Y/c), selecting the NONZERO solution. Y>0 for c<1 and Y<0 for c>1, and Y<1 always. Thus the old fixed-x exponential gap is not uniform in x~k: it tends instead to 1−Y(c).

For the finer x=k+a (fixed real a), the root satisfies y=−2a/k+O_a(k^(-2)), so A−λ=1+2a/k+O_a(k^(-2)); if a=0 the equality y=0 is exact. Proof when a≠0: y→0 and log(1−y)+k log(1+y/x)=0. Divide by y (nonzero since a≠0); the resulting expression is k/x−1−(1+k/x²)y/2+O(y²). This forces y=O(1/k) and gives the stated expansion by substitution. The explicit root select is essential: a Newton iteration on the unfactored master polynomial can converge to z=x instead of λ, especially when x≥k.

## Scope
Congruence I_T(x)≡1 mod x for integral x is exactly the integer polynomial's constant term (x=2 specializes to Rédei); it is not a characterization of H values, nor is the interpolation equality for low-degree truncations valid without higher-pack terms. In general I_T(−1) is the alternating independent-set sum, related to reduced Euler characteristic with a sign convention, not automatically a Betti number. The source's numeric hierarchy and universal mathematical claims should not be inferred from the recurrence theorem. The new moving-parameter distinction is a genuine asymptotic phase transition rather than an arbitrary numerical assignment.
