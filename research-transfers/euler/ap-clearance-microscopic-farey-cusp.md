# Microscopic Farey cusp: arithmetic at fixed distance from the binding denominator

The [AP scaling limit](https://github.com/eliottcassidy2000/each-problem/commit/b3d7de196ec3d8f727f451b2704506ac51d8ac43) takes N to infinity at fixed scaled clearance. There is a different limit at clearance 1/(N+h), for fixed real h>1. Write Λ_N(r) for the measure of phases with min_(1≤v≤N)||vt||≥r. Then
```
N² Λ_N(1/(N+h)) / log N
  = 2 Σ_(1≤j<h) (h−j) φ(N+j)/(N+j) + o_h(1).
```
The sum is finite and involves the actual neighboring integers; it does not become a constant in general. In particular for h=2 the liminf is zero and limsup is two, even though the Cesàro mean tends to 12/π².

**Exact layer.** The cited Farey formula groups by the sum of the adjacent denominators. At r=1/(N+h), only sums N+j with 1≤j<h contribute. For m=N+j, q runs from j to N and s=m−q. By reflection in the midpoint and 1/(qs)=(1/q+1/s)/m, the exact contribution is
```
  2(h−j)/[(N+h)(N+j)] * Σ_(j≤q≤N, (q,N+j)=1) 1/q .
```

**Uniform harmonic estimate.** Extending the harmonic bank to 1≤q≤m changes it by O_h(1). Inclusion-exclusion and H_floor(m/d)=log(m/d)+γ+O(d/m) give
```
  Σ_((q,m)=1,q≤m) 1/q
   = (φ(m)/m) [log m+γ+Σ_(p|m) log p/(p−1)] + O(τ(m)/m).
```
The prime sum is O((log log m)^2): below log m bound by the sum over all integers; above log m use Σ_(p|m) log p≤log m. Also τ(m)≤2√m by pairing divisors. This proves the stated expansion without a sieve error on a shrinking geometric window.

For h=2 only N+1 appears. Choosing N+1 prime forces φ(N+1)/(N+1) to tend to one; choosing N+1 a primorial forces it to tend to zero by divergence of the prime reciprocal sum. For general fixed h the Cesàro mean of the normalized clearance is (12/π²)Σ_(1≤j<h)(h−j), using φ(m)/m=Σ_(d|m) μ(d)/d and absolute convergence of Σ μ(d)/d². At integer h this is 6h(h−1)/π², not 6h²/π² from substituting into the macroscopic leading cusp without controlling the order of limits. All statements are for consecutive speeds, not arbitrary Lonely Runner speed sets.
