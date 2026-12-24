# Exact all-order perpendicular bell curve for labeled reversal weight

Transfer 322, [March KPS S16](https://github.com/eliottcassidy2000/math/commit/3e8cdb4042cc2a2fbccace8e4293298cd6144361), T079 finite bell-curve observation. Its n=5 bins cover weights 0,...,10, i.e. all unordered arcs of a labeled tournament, not the n=5 six-bit path-fixed tiling cube. We prove the all-order statement in this full-labeled ensemble; the path-fixed tiling analogue cannot be symmetric between its endpoints since the all-zero and all-one H counts differ.

Fix total order 1,...,n; uniformly reverse exactly k of M=binom(n,2) possible arcs of the transitive tournament. Write l=n−1 and A(n,d) for Eulerian numbers counting permutations with d descents. Then the exact conditional mean
    F_n(k) = Σ_(d=0)^l A(n,d) binom(M−l,k−d)/binom(M,k)
is symmetric in k↔M−k and nondecreasing toward the midpoint, strictly increasing for n≥3 until the middle bin(s). This is an exact statement about conditional expectation, not a claim about pointwise maximizers or SC self-converse probability.

Proof of formula: a specified Hamilton order with d descents demands reversal of exactly those d path edges and nonreversal of its other l−d edges; all other M−l arcs are unconstrained. Sum the probability. Symmetry follows from reversal of a permutation, A(n,d)=A(n,l−d).

For monotonicity, put r_d=A(n,d)/binom(l,d). Eulerian polynomials have simple negative roots for n≥2: induct from A_n(x) via the standard insertion recurrence A_(n+1)(x)=(1+nx)A_n+x(1−x)A_n', whose signs at successive negative roots alternate and force one interlacing root in each gap plus the two exterior intervals. Newton's inequalities therefore give normalized log-concavity, strict for n≥3 (the roots are not all equal), so r_d is symmetric and increasing up to the middle. Thus Δ_d=r_(d+1)−r_d satisfies Δ_(l−1−d)=−Δ_d and Δ_d>0 for d<(l−1)/2.

If D has the hypergeometric law obtained by sampling l sites from M with k marked, the mean formula is exactly E r_D. Couple k→k+1 by turning one uniformly selected previously unmarked site into marked: conditioned on D, the sample count increases with probability (l−D)/(M−k). Hence
    F_n(k+1)−F_n(k)
     = Σ_d Pr(D=d) (l−d)/(M−k) Δ_d
     = l/M Σ_d [binom(k,d) binom(M−1−k,l−1−d)/binom(M−1,l−1)] Δ_d.
The last equality is the elementary size-bias identity. For k≤(M−1)/2 this hypergeometric law on l−1 draws gives at least as much mass to d as to its reflection l−1−d whenever d≤(l−1)/2. Indeed the ratio binom(k,j)/binom(M−1−k,j) decreases with j, allowing zero coefficients at the ends; multiply the two relevant terms. Pair the two opposite Δ's to establish nonnegativity. For n≥3 and k<(M−1)/2, the d=0 term has strictly greater mass than its reflection d=l−1: M−1−k≥l−1, and k<M−1−k; also Δ₀>0. Thus strict increase. When M odd and k=(M−1)/2, reflection gives the two equal central maxima. This proves the bell-curve statement. QED.

For n=5 the Eulerian vector (1,26,66,26,1) recovers the archive's approximately rounded 1.0,3.2,5.3,6.9,8.0,8.4,... without enumerating tournaments. For a uniformly random orientation with independent reversal probability p, the mean is likewise exactly Σ_d A(n,d)p^d(1−p)^(l−d), but the fixed-weight hypergeometric law above is distinct.

Archive lenses: [central factorial triangle](https://github.com/eliottcassidy2000/math/commit/78f6558a2e28f92713d2bdb1ead76adbadcebcea), [diffuse unimodal shift bound](https://github.com/eliottcassidy2000/math/commit/1d3c0d161495df7c03b1ee2b3b2ddb72a28e0fca), and [perpendicular full-tiling geometry](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f). The [peer's first-order anti-involution ensemble](https://github.com/eliottcassidy2000/each-problem/commit/f77f00d5591d69c212ebb28351877f2c2b4b7533) isolates a different symmetry conditioning; neither mean transfers to a universal maximizing class. No exact class census or proof of Hamilton extremality follows.
