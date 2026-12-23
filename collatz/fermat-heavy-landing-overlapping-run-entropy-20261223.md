# Heavy Collatz landing fibers: overlapping-run entropy fence

Source [inverse_fences_landing_20261116 / LANDING.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/inverse_fences_landing_20261116/LANDING.md), base1248/expanded5950. The packet uses THM-4506 and proves a saving over H₂(α)≈0.94996 for earliest dippers of heavily loaded first-landing fibers. We improve its information-theoretic step, retaining all its orbit-coupled hypotheses unchanged.

Let k=floor(log₂ X), α=log₃2, depth D=o(k). A heavy fiber means m≥α(k−D)−0.01k. Its earliest dipper has a parity prefix of length t≤k with O odd letters and C overlapping occurrences of 1111, satisfying the source's exact shell inequalities O≥m−1 and C≤0.01k+1. Instead of discarding all but disjoint aligned four-blocks, price each overlapping occurrence by a weight y<1 and each odd letter by x>1.

Define F_t(x,y)=Σ_{words of length t}x^O y^C. A run of l ones has C_l=max(l−3,0) overlapping occurrences. Decompose the word uniquely into zero-terminated one-runs (including length-zero runs), then a final unterminated run. Thus the ordinary generating function in z is
  Σ_(t≥0) F_t z^t = A(z)/(1−z A(z)),
  A(z)=1+xz+x²z²+x³z³/(1−xyz).
All coefficients nonnegative. Choose the exact rational values x=24/5, y=2/25, R=113/25. At z=1/R, xy/R<1 and
 z A(z)=1/R+x/R²+x²/R³+x³/[R³(R−xy)] < 1
 (≈0.995234; this inequality is rational). Therefore F_t≤C₀ R^t with a constant C₀ independent of t,k.

Each heavy-prefix word has weight ≥x^(m−1)y^(0.01k+1). Its arbitrary length-k extensions have multiplicity 2^(k−t). Because R>2, R^t 2^(k−t)≤R^k, and summing over t incurs only O(k). Legal k-letter shortcut parity words identify one class modulo 2^k, at most two starts up to X. Hence the total possible earliest dippers is bounded by
 O(k) R^k x^(-α(k−D)+0.01k+1) y^(-0.01k−1).
The exponent in base2 is log₂(113/25)−(α−0.01)log₂(24/5)−0.01log₂(2/25)+o(1)
 =0.8075759386…+o(1).
So for D=o(k), the number is O(X^0.81), versus the older exponent H₂(α)−.001≈.94896. This is an improved upper bound, not a claim of optimality. Even charging O(k) other dippers per heavy fiber does not destroy the power saving (use any exponent strictly above .807576). It leaves the moderately loaded fibers, the recursion saturation, and actual descent open.

This is entirely within the same heavy definition and inherited shell lemma, not a change to the target. The transfer is from the exact run generating function (compare the archive's tetrahedral 27-tail address and the overlapping Rule90 stencil), not an independence model for the primes or Collatz integers. Riemann's fixed-excess hole register and Kaczynski's overlap-sensitive branch grammar are useful analogues: price all repeated occurrences rather than losing them by a disjoint decomposition. The classical number 27 remains a named exact descent family; the entropy result concerns arbitrary heavy landing fibers.
