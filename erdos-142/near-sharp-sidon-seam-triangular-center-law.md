# Near-sharp Sidon seam forces a triangular distribution of physical center edges

This strengthens the [separate one-lane tariff](https://github.com/eliottcassidy2000/each-problem/commit/632b2438ddf14a7cdd1f242091781bef1f20eec5) when the full component is near sharp. Recall that for odd h the odd-seam equality graph has parity shores P,Q and edge label x+y=2w−5h. A Sidon center bank gives codegree at most one. Write a=|P|, b=|Q|, e=|E|>0, and assume both a,b≥1. Put
```
Δ=a(a−1)+e−e²/b,
δ=(sqrt(b(e+Δ))+sqrt(bΔ))/e.
```
For every P'⊆P and Q'⊆Q the fraction of edges between them differs from (|P'|/a)(|Q'|/b) by at most δ. No assumption on the position of the shores is needed for this assertion.

**Proof.** Let M be the 0/1 incidence matrix, d_y the column sums, and F the symmetric matrix of missing off-diagonal codegrees, with zero diagonal. Then MMᵗ=J+diag(d_x−1)−F, and ∑F=a(a−1)+e−∑_y d_y² ≤ Δ. The latter number is nonnegative. Also ∑_y(d_y−e/b)²≤Δ. For the centered vector x=1_{P'}−(|P'|/a)1, xᵗJx=0, |x_i|≤1, and xᵗMMᵗx≤e+Δ. Taking its inner product through M with 1_{Q'} costs at most sqrt(b(e+Δ)). Replacing the remaining column-degree total over Q' by its proportional share costs at most sqrt(bΔ). Divide by e.

**Physical center law.** Suppose now that each parity shore has normalized interval-prefix discrepancy ≤ε after scaling by h. For every s∈[0,2], the empirical edge fraction with (x+y)/h<s differs from the triangular CDF (sum of two independent uniform [0,1] variables) by at most
```
k δ + 2ε + 1/k    (k≥1 integer).
```
Indeed partition the first shore into the k equal positional bins. Lower and upper staircase rectangle unions bound the diagonal cut; each uses at most k rectangles and so pays kδ. Under the product of the two empirical shore measures, replace the second-shore CDF by the uniform CDF at cost ε. Its argument varies by at most 1/k within each bin. Finally integrate the nonincreasing clipped affine function against the first shore, at cost ε by summation by parts.

In particular suppose a,b comparable, a,b→∞, and e≥(1−η)a√b with η→0. Then Δ≤2ηa²+e, so δ=O(√η+b^(−1/4)); the CDF error is O(ε+√δ) by optimizing k. At s=1, the lower lane is x+y<h and the upper lane its complement. A near-sharp spread Sidon component therefore needs **half its edge mass in each physical lane**, sharpening the previous one-third minimum. The quadratic pieces of the CDF additionally specify the necessary edge mass in every fixed center subinterval. The sparse band construction can still avoid this conclusion by not satisfying the shore-discrepancy guard.

This is a structural restriction on a candidate equality component, not a claim that actual AP-free near-extremizers produce such components or approach this Sidon scale. It proves neither signed mean in [Issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
