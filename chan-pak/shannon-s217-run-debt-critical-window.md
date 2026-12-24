# S217: the critical run window and a second-order invisible debt

[Inherited exact run-defect law and low-run argument](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/run-entropy/PROOF.md). Both results below are proved, not universal Chan–Pak occupancy.

## 1. Near-critical low-run restriction still has zero density

Fix a finite core bank as in S217. Write L_N=log2 N. For every fixed c≥1/sqrt(8), all but o(X) positive integers N≤X have no legal recipe whose two padding words have at most

    L_N/4 - c sqrt(L_N ln L_N)

one-runs in total. This narrows the archived fixed-fraction obstruction to a moderate-deviation window at the entropy boundary. The statement is about distinct targets; it would force high-complexity recipes for almost all targets if the occupation conjecture holds.

Proof. Write L=log2 X. The inherited strongness and positivity bound gives total padding k≤floor L. Each split with k digits injects into k+1 binary digits using a separator zero. Exactly j one-runs occur in binom(k+2,2j) binary strings; this is the archived gap-endpoint bijection. The function g(x)=x/4-c sqrt(x ln x) is increasing eventually. Exclude finitely many initial values. For N≤X an admissible budget is at most R=floor g(L).

For all k≤L-3 log2 L there are O(X/L²) tuples in total, because there are k+1 splits, at most 2^k raw pairs per split and a fixed bank size. Sum the geometric series. For k>L-3 log2 L, set n=k+2 and m=2R; then n/2-m=2c sqrt(L ln L)+O(log L) uniformly. For large L, m<n/2. The binomial tail has a sharp enough upper bound

    sum_{i≤m} binom(n,i) ≤ O(2^n L^(-8c²)/sqrt(ln L)).

To prove this, the ratio of successive terms backwards is at most m/(n-m+1), giving geometric factor at most (n-m+1)/(n-2m+1)=O(sqrt(L/ln L)). Stirling's factorial bounds yield binom(n,m) ≤ O(2^n n^(-1/2) exp(-2(n/2-m)^2/n)); the entropy bound in the exponent follows from concavity and the second derivative of binary entropy in natural units ≤-4. The exponent is -8c² ln L+o(1). These statements are uniform in the retained k-range. Multiply by k+1 and sum over the large k range using the geometric factor 2^k: O(X L^(1-8c²)/sqrt(ln L))=o(X), including equality. The finite bank constant has no effect. Collisions only decrease distinct target count.

This does not prove density at lower c, or prove that any particular target must have high run complexity. The coefficient 1/sqrt8 is the endpoint of this counting bound, not known to be an actual sharp occupancy threshold.

## 2. The hidden reversal defect is almost a run count, but not exactly

Let b_i, 1≤i≤n, be independent unbiased bits; z their n-digit integer; R its one-run count; δ=z rev_n(z)/2^n-f(z), where f is the archived quadratic recurrence. This is a fair-word model, not a claimed distribution over distinct graph counts.

Expansion gives

    δ=(1/2) sum_i b_i + sum_{i<j} w_(j-i)b_i b_j
    w_1=-3/4, w_d=2^(-d-1) for d≥2.
    R=sum_i b_i - sum_i b_i b_(i+1).

The first identity follows by multiplying the digit series, subtracting the i>j part counted in f, and subtracting its extra adjacent-bit term. Put s_i=2b_i-1. The Walsh coefficients of δ are the constant Eδ, linear coefficients β_i=(1+sum_{j≠i}w_|j-i|)/4, and pair coefficients w_d/4. For R, the linear coefficients are 1/4 at each endpoint and zero in the interior (n≥2); pair coefficients are -1/4 at adjacent pairs only. Independence gives orthogonality of the named Walsh monomials, without a decorrelation assumption.

Since sum_d w_d=-1/2, β_i decays geometrically away from the boundary (apart from the first two sites). The sum of their absolute values and of their squares is O(1). Consequently

    Eδ=n/8+2^(-n-2), ER=(n+1)/4  (n≥1),
    Var δ = (7/192)n+O(1),
    Var R = n/16+O(1),
    Cov(δ,R) = (3/64)n+O(1).

The mean follows by summing (n-d)w_d/4 plus n/4; the variance coefficient uses sum w_d²=9/16+1/48=7/12. The covariance uses just the common adjacent-pair term. In particular the limiting best scalar linear prediction coefficient of δ from R is 3/4, and

    Var(δ - 3R/4) = n/768 + O(1),
    Corr(δ,R) → sqrt(27/28).

The last residue retains the longer-distance pairs, with no adjacent quadratic term: its variance coefficient is precisely (1/16) sum_{d≥2} 2^(-2d-2)=1/768. Thus the named run counter reads 27/28 of the leading variance, but even the optimal linear run read misses a growing fluctuation. There is no claim that a nonlinear run read cannot improve the coefficient. For two independent padding words the same variance and covariance laws hold with n replaced by a+b and bounded errors, whether or not the prefix first bit is forced: conditioning one bit affects only its geometrically summable couplings, bounded in magnitude. This is a principled second register for near-multiplication recoding.

## Checks

Enumerated all n-bit words for n=1,...,15 (65,534 exact dyadic inputs). Compared direct defect and run moments with the orthogonal Walsh coefficients. For n=15, variance δ=0.5503682030248456, covariance=0.7187461853027344, run variance=1. The residual variance=0.03474892507074401 (boundary terms remain visible). The all-order proof is the coefficient computation, not extrapolation.

```python
from fractions import Fraction as F
for n in range(1,16):
    f=[0];D=[];R=[]
    for z in range(2**n):
        if z:
            u=z//2
            f.append(f[u]+(u+u%2 if z%2 else 0))
        s=f'{z:0{n}b}'
        D.append(F(z*int(s[::-1],2),2**n)-f[z])
        R.append(sum(b=='1' and (i==0 or s[i-1]=='0') for i,b in enumerate(s)))
    N=2**n
    m=sum(D)/N; r=F(sum(R),N)
    assert m==F(n,8)+F(1,2**(n+2)) and r==F(n+1,4)
    w=lambda d: -F(3,4) if d==1 else F(1,2**(d+1))
    beta=[(1+sum(w(abs(i-j)) for j in range(n) if i!=j))/4 for i in range(n)]
    rb=[F(1,2)-F(int(i>0)+int(i<n-1),4) for i in range(n)]
    assert sum((d-m)**2 for d in D)/N==sum(x*x for x in beta)+sum((n-d)*w(d)**2/16 for d in range(1,n))
    assert sum((d-m)*(u-r) for d,u in zip(D,R))/N==sum(x*y for x,y in zip(beta,rb))+F(3*(n-1),64)
```

## Historical cross-links

* [Resonance debt grading, S531](https://github.com/eliottcassidy2000/math/commit/a9f5389eb8299d39a674b34ef9dbd46bf199a463): distinguish the pair layer from the rest; here the Walsh expansion is exact and the near-neighbor layer has a literal variance fraction, unlike the unresolved LRC resonance conjecture.
* [Danger-circulant observer, Klein S36](https://github.com/eliottcassidy2000/math/commit/78f137f3ffa698e7ff0da500f18bba561e67cfd9): marked difference interactions, here arranged by distance along a binary word; boundary is essential.
* [S255 beta-split correction](https://github.com/eliottcassidy2000/math/commit/f79283d3d558bb4cb23c2aad29ef6652db8dbd93): a scalar sufficient threshold can overconstrain the easy class; separate the large-deviation obstruction from the exact integer aperture.
* [Order-15 row-degree collision](https://github.com/eliottcassidy2000/each-problem/commit/734ed9b4f1647890d366d476ed870aed31cf57e6): a complete univariate register can miss joint pair placement. Here the lost register is explicitly the nonadjacent Walsh layer, yielding its residual energy.
