# Transfer 1388 — quadratic relaxation of the strict-chart class walk
Source [Opus S295](https://github.com/eliottcassidy2000/math/commit/cdcc21c0b91e0fce3081fe6fe8845a5dde1486c5). Distinguish physical walk from stationary-recharted class walk. The archive's detailed balance is correct; its 2/n scale and exact OU inference are not.

Let m=C(n−1,2), π the uniform strict chart projected to ordinary classes, E conditional expectation onto class-constant functions, P random one-coordinate flip. K=EPE restricted to the image of E is the reversible Markov chain which independently recharts in each class before the next flip. It need not describe a sequence of un-recharted flips. The Rayleigh gap γ(K)≥2/m by the Walsh cube Poincaré inequality on the restricted subspace. This is the gap from eigenvalue +1, not the absolute gap of a nonlazy chain.

Upper bound: define s_i=outdeg−indeg, Q=∑s_i². On the strict chart s=b+∑x_e v_e, where b=e_0−e_(n−1) and v_e=e_i−e_j, e ranges over nonpath edges. Walsh weights of Q at degrees one and two are
W1=4∑(b_i−b_j)²=8(n−1),
W2=4∑_i C(d_free(i),2)=2(n−2)²(n−3).
Indeed endpoint free degrees n−2 and others n−3; two edge vectors dot to ±1 iff they meet. Therefore for nonconstant Q,
2/m≤γ(K)≤(2/m)(W1+2W2)/(W1+W2)≤4/m.
Thus γ=Θ(n⁻²) and relaxation Θ(n²). The ratio of the archive's proposed gap 2/n to actual upper bound diverges. No eigenvector or exact OU assertion follows from a near-Rayleigh equality.

## Lazy entropy bound
For L=(I+K)/2 the cube step is uniform random-coordinate resampling. Relative entropy of a density f with respect to the uniform cube drops by at least Ent(f)/m. To see this in probability form, if X has law f, conditional entropy deficits d_i=log2−H(X_i|X_{−i}) sum to at least m log2−H(X), by H(X)≥sum H(X_i|X_{−i}) (chain rule). Resampling i removes d_i, and entropy of the mixture is at most the average by convexity of relative entropy. Conditional expectation onto classes further contracts entropy. Hence D(μ L^t||π)≤(1−1/m)^t m log 2 (natural log). Pinsker gives TV ≤ sqrt(m log2/2) exp(−t/(2m)), a uniform O(m(log m+log(1/ε))) mixing bound for the lazy recharted walk. This is O(n² log n) at fixed error, not an assertion about the un-recharted hidden-state process.

Archive:
- https://github.com/eliottcassidy2000/math/commit/524dbae62cd67a33b53287c06609dfc346459289 — codex-2026-06-04-S629: analyze SC perspective flips and cyclotomic carriers
- https://github.com/eliottcassidy2000/math/commit/64262f668f60c55b1af414a663524c5d201d0df4 — kps-2026-07-08-S79: k=11 tail RESOLVED via opus D3 (HYP-5357) -- diam>=16 tail closes decoupled (min D3=0.517, +0.186); 2 crude bricks (maxR2-by-diam=614 via 1+10 split + D3>=0.458 for R2<=614); S78 coupling dissolved by
- https://github.com/eliottcassidy2000/math/commit/7e7c48cc4e0661e07592356ea70b60e4d1f8000c — kps-2026-06-18-S8: LRC(14) route-validity — local monotone descent for 'consec extremal' is DEAD (gap-contraction increases EWLB 164/386 & S_1 173/431; stranger-pull-in non-monotone, resonance dips at w≡0 mod7); consec i
The local descent obstruction and gap-control sources caution that one aggregate coordinate need not be a Markov state; the cyclotomic perspective is useful for retaining the exact Walsh mode.
