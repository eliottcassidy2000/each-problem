# Passage 64: exact dimension cost of the three-state halving observer

Read line range 32,555–33,136. The passage's signed Collatz branches, F=U+S divisor cube, three-state 1/2,1/4,1/4 fruit fold and planar Jacobian motivate distinguishing full halving data from a truncated observer. The proposed lower bound 7/4 is sufficient for descent but the full force of the truncated observer can be measured precisely in the 2-adic code space.

## The exact variational boundary
For odd 2-adic states, code the successive accelerated odd steps by k_i≥1, the halving count. Apart from the countable terminating-code points, every sequence of positive k_i determines a unique odd state, via nested parity cylinders of lengths K_m=Σ k_i. The diameter of a cylinder in the odd 2-adic space is 2^(−K_m−1). Haar measure gives independent weights 2^(−k).

For c(k)=min(k,3), define E_a={x : liminf_m m^(−1) Σ c(k_i) ≤ a}, with 1<a<7/4. Then its Hausdorff dimension is the unique s∈(0,1) satisfying
    min_{λ≥0} P(s,λ;a)=1,
where
    P=2^(−s)e^(λ(a−1))+2^(−2s)e^(λ(a−2))
       + [2^(−3s)/(1−2^(−s))]e^(λ(a−3)).
This is an explicit scalar optimization (no empirical density assumption).

Let q=2^(−s), t=e^(−λ), r=qt. The minimizing λ is characterized by the mean constraint a, or equivalently
    (3−a) r²/(1−q)+(2−a)r−(a−1)=0.
The pressure equation then reads
    q t^(1−a)(1+r+r²/(1−q))=1.
In particular the high-state tail is geometric conditional on that state, not a single valuation-3 symbol.

Proof of upper bound: for a+ε below 7/4, the length-m cylinder covers with Σ c≤m(a+ε) have total s-dimensional content bounded by the sum of their weights 2^(−sK_m), which is at most P(s,λ;a+ε)^m for λ≥0. If s is above the proposed root the pressure is strictly below one at a suitable λ, and remains so for small ε. Sum this geometric bound for all m≥m0. Every E_a point is covered infinitely often and K_m≥m; letting m0 increase gives zero s-Hausdorff measure.

For the lower bound, choose s,λ at the pressure root and a corresponding independent halving-letter distribution
    p_k=2^(−sk) exp(λ(a−c(k))).
It sums to one and has mean c=a by minimization in λ (strictly interior for the stated a). It has exponential tail, finite mean k, and finite entropy. By the strong law, the length-m logarithmic cylinder mass equals −s K_m log 2+o(m) and K_m/m tends to a finite positive limit. The maximum next code length is o(m) almost surely by exponential-tail Borel–Cantelli, so the same local-dimension limit s holds at arbitrary intermediate dyadic precision (the cylinder at an intermediate run lies between the enclosing complete-code cylinders). The mass distribution bound on dyadic balls therefore gives dimension ≥s for the a-level, which lies in E_a. This proves equality without assuming any typical distribution of ordinary integer trajectories.

For existence/uniqueness, at s=1 the mean under λ=0 is 7/4, so the pressure minimum is strictly below 1 when a<7/4. At s↓0 the minimizing r is asymptotic to a positive constant times sqrt(1−q), forcing t→0 and P→infinity because a>1. The minimum is continuous and strictly decreasing in s (each individual term shrinks at least by 2^(−Δs)). Thus exactly one root; λ>0 throughout. The boundary cases follow by limits (dimension zero at a=1, full dimension for a≥7/4).

## Price of folding the high state
For the *full* mean constraint liminf K_m/m≤a with 1<a<2, the same coding argument gives H_2(1/a), the usual binary entropy: the maximizer is the geometric distribution with mean a and p_k=(1/a)(1−1/a)^(k−1). The upper cover follows by the full-mean pressure, the lower by the independent geometric measure. Numerical bisection of the two-variable formula above gives:

| a | cap-3 dimension | full-mean dimension | maximizing cap-3 mean k |
|---:|---:|---:|---:|
| log2(3) | 0.9831525057 | 0.9499555272 | 1.7674019656 |
| log2(10/3) | 0.9999097819 | 0.9833942193 | 1.9810906082 |
| 1.7 | 0.9986249179 | 0.9774178175 | 1.9279926964 |
| 1.5 | 0.9574644681 | 0.9182958341 | 1.6528518913 |

Values are numerical evaluations of exact scalar equations, not rigorous rounded decimal intervals. At the source's sufficient target log2(10/3), failure of the truncated test lives in an almost-full-dimensional Haar-null set. Thus the beautiful 1/2,1/4,1/4 fruit fold does not justify neglecting the excess precision inside the high state: the three-symbol projection substantially enlarges the exceptional code set compared with the full-mean observer.

For a positive nonrepeating odd trajectory that never reaches 1, u_j→infinity because each bounded height contains finitely many integers. Summing log2 u_(j+1)=log2 u_j+log2(3+1/u_j)−k_j and using u_m≥1 shows limsup K_m/m≤log2 3. This is a necessary condition, not exclusion of those seeds. In particular the full-code entropy exponent 0.9499555 matches the earlier critical-entropy packing threshold but concerns a different measured set. A hypothetical finite nontrivial periodic orbit is not covered by this nonrepeating argument. None of the dimension calculations excludes a particular positive integer (the integer sector is countable).

## Connected source lenses
[Critical-entropy path packing](https://github.com/eliottcassidy2000/math/commit/e919f3da58fdbe76cd89f4acfea801c4e0b59686) keeps the actual upper count of visited integer heights, while the present result measures entire low-mean 2-adic code sets. [Pascal boundary mixture](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) relates probability weights to code trees; here the geometric high-tail optimization is explicit. [Dyadic Zeckendorf three-child smoothing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/dyadic_zeckendorf_ternary_smoothing_20261207/README.md) cautions that smoothing must not erase a legal packet. The peer's and our reviewed [Haar coalescence theorem](https://github.com/eliottcassidy2000/each-problem/commit/17f4f6eba558357dfd0c6e3fb1d371b0b4037672) establishes a distinct conull equal-time joining property; it does not constrain these integer exceptions or prove convergence to 1.
