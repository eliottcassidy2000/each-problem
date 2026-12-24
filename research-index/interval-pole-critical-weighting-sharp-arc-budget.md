# The critical interval spectral edit scale is sharp within tournaments

The sufficient o(n log² n) edit budget in the [stability note](https://github.com/eliottcassidy2000/each-problem/commit/237a67b3273fc462b1692875c9fc0f8a475956dd) is sharp in order for arbitrary changes of tournament arcs. For every sufficiently large odd n there are Θ(n log² n) actual flips producing a new positive mass near real part zero in the singular-value critical law, for every fixed λ. No exact limit for that atom is asserted.

## Actual flip construction
Independently reverse each interval-tournament arc with probability p=log²(n)/n. If A is the original adjacency and B the edited adjacency, write B=C+M with C=(1−2p)A+p(J−I) and M its centered random part. The upper triangle entries of M are independent, centered Bernoulli deviations with fixed signs; M is skew-symmetric, with off-diagonal second and fourth moments at most p. With probability tending to one the number of flips is Θ(n²p) and ||M||_F²=Θ(n²p). The latter follows directly from M's entry magnitudes, 1−p at flipped pairs and p elsewhere. The expected sum of fourth powers of singular values is O(n²p+n³p²): expand tr((MᵀM)²), and only closed length-four words in which each unoriented edge appears at least twice survive. The ones supported on one edge number O(n²) with expectation at most p; the two-edge words number O(n³) with expectation at most p². By Markov, there are actual outcomes with all the asserted quadratic bounds and fourth-power sum O(n log⁴ n). Fix one each n. Interpolation, (Σ σ²)^(3/2)/(Σ σ⁴)^(1/2) ≤ Σ σ, gives ||M||_* ≥ c n log n for an absolute c>0.

## Large low-scale mass survives the deterministic interval matrix
Let r=ceil(n/sqrt(log n)). The explicit interval singular values are O(n/j) after sorting, including the constant mode. Consequently C=C₀+C₁ with rank(C₀)≤r+1 and ||C₁||_op=O(sqrt(log n)): truncate A at rank r and include pJ as a rank-one term. Put R=r+1. By singular-value min-max and rank interlacing,
```
σ_i(B) ≥ σ_(i+R)(M+C₁) for i+R≤n;
σ_i(B) ≤ σ_(i−R)(M+C₁) for i>R.
```
Weyl's operator-norm bound changes each σ_i(M) by at most O(sqrt(log n)) under C₁. Thus the tail of B past index 2R has nuclear mass at least
```
||M||_* − Σ_(i≤3R)σ_i(M) − O(n sqrt(log n))
      ≥ c n log n − sqrt(3R)||M||_F − O(n sqrt(log n))
      = Ω(n log n).
```
Its largest singular value is O(log^(5/4) n), by σ_R(M)≤||M||_F/sqrt(R). Singular values below one cost at most n in nuclear mass. On the remaining tail 1≤σ≪log^(5/4)n, the critical multiplier σ^(2λ/log n)=1+o(1) uniformly, and all 2log σ/log n tend uniformly to zero. The total edited critical mass is O(n log n), by ||B||_*≤||C||_*+||M||_*=O(n log n) and the bounded critical multiplier on σ≥1, with a separate O(n) contribution below one. Hence a fixed positive fraction of mass lies in a shrinking interval about zero. The original limiting e^(λs) density has no atom, so this cannot have the original limiting law. This proves sharpness of the arbitrary edit threshold in order, but not for regularity-preserving edits or an exact atom coefficient.
