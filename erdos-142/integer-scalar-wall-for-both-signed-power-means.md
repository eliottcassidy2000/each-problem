# Erdős 142: an integer scalar wall for both signed power means

The [mesoscopic stability note](https://github.com/eliottcassidy2000/each-problem/commit/79da22e28aff8d69513162c87d147251a088d2b2) supplied a real-valued oscillatory control. The following shows that neither integer unit increments, eventual product supermultiplicativity, nor the strong square-packing inequalities resolve the issue: there is an integer sequence satisfying all of them for which **both actual arithmetic Cesàro defect means oscillate unboundedly, in the same sign on common subsequences**, for every fixed shift d,B. This is a negative test for scalar inputs, not a statement that the actual r₃ has these oscillations.

Define G(t)=sqrt(1+t)[1+ε sin(log(1+t))]−1 for ε=1/10 and t≥0, R(x)=x exp(−G(log x)), and a(n)=ceil(R(n)). Then:
- a is nondecreasing, positive, and each step is 0 or 1. Indeed 0<R'≤1 from 0<G'<1, G≥0.
- a is subadditive: R(x)/x decreases, so R(x+y)≤R(x)+R(y); ceilings preserve that inequality.
- a(mn)≥a(m)a(n) when both m,n are sufficiently large. The concavity of G implies the margin G(s)+G(t)−G(s+t) is nondecreasing separately in s,t. On the diagonal it grows at least as (2·.9−sqrt(2)·1.1) sqrt(s)+O(1)→∞. Thus for large m,n the real product inequality beats the factor-four cost of two ceilings.
- a(n²)≤min{(n−1)a(n),n a(n−1)} for all sufficiently large n. The margin G(2t)−G(t)≥(sqrt(2)·.9−1.1) sqrt(t)+O(1) tends to infinity, so both right sides exceed a(n²) by divergent ratios.
- a(n)=n exp(−Θ(sqrt(log n))) and its normalized density is locally flat on every multiplicative interval of log-width o(sqrt(log n)). These properties are not confined to good shells. The ordinary unit-jump plateau counts follow from subadditivity exactly as for r₃.

Here are the signed means themselves. Put L=log n, θ=log L, A(θ)=1+ε sin θ, and α=log p. For f(n)=log(n/a(n))+d loglog n−B, the two large arguments in the defect give
  E_p(n)=p sqrt(L) · [A(θ)A(θ+2α)−A(θ+α)^2]/A(θ) + O_(p,d,B)(log L+1).
The uniform lower bound A≥.9 justifies the division and linear propagation of the smaller additive errors. The same formula holds for (1/N) Σ E_p(n), with L,θ taken at N and the same error order: discard n<N/(log N)^2 at cost o(1), while on the remaining range both the logarithm and the phase differ from their values at N by at most O(loglog N) and O(loglog N/log N), respectively.

Expanding the numerator gives the exact cancellation
  2ε(cos α−1) sin(θ+α) − ε² sin² α.
Thus it has both signs. For p=2 and 3 simultaneously, take θ near ±π/2−(log2+log3)/2 modulo 2π. The two sine terms then have the same sign and magnitudes cos((log3−log2)/2)>.9. The quadratic term cannot defeat the positive branch for ε=.1, since sin²α=(1−cosα)(1+cosα). Taking integer N nearest exp(exp θ) does not change these limits. The shifted means tend to +∞ on one common subsequence and −∞ on the other, at order sqrt(log N), for every fixed d,B.

This strengthens the earlier obstruction in three ways: integer-valued monotone unit increments, the explicit square bound in [dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), and actual ordinary signed averaging rather than a leading coefficient alone. It does not model AP-free extremal sets. Any successful scalar proof must use an additional constraint reflecting the arithmetic of progressions and not merely these box-size and product comparisons. The dossier's pair of mean estimates for the actual r₃ remains open.
