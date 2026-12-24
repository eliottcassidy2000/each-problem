# Erdős 142: the scalar axioms do not force even a logarithmic order

This strengthens the [integer scalar wall](https://github.com/eliottcassidy2000/each-problem/commit/6f6fea09) from a drifting leading coefficient at a fixed power to an oscillating power itself. It is a synthetic comparison, not a candidate formula or oscillation claim for the actual r₃.

Take a=1/3, b=1/24. Write u=log(1+L) and let F(0)=0, F'(u)=α(u)=a+b sin(log(1+u)). Define H(L)=exp F(log(1+L)), G(L)=H(L)−1, and R(n)=ceil(n exp(−G(log n))). Then the loss of R has lower and upper logarithmic orders exactly a−b/√2 and a+b/√2. Indeed integration gives
  F(u)=a u+(b/2)[(1+u)(sin log(1+u)−cos log(1+u))+1].
The ceiling changes the loss by O(exp(G(log n))/n). Both limiting orders are strict positive powers below 1/2.

The sequence is positive, has increments 0 or 1, and is subadditive: G' is positive and bounded by 1, so the underlying real sequence is increasing with derivative at most 1 and has decreasing density. Moreover G is strictly concave because
  H''(L)=H(L)[α(u)^2−α(u)+α'(u)]/(1+L)^2<0.
The bracket is negative throughout since 7/24≤α≤3/8 and |α'|≤1/24. The product-loss margin G(s)+G(t)−G(s+t) is nondecreasing in each variable and on the diagonal grows at least as (2−2^(3/8))H(s)−1. Thus R is eventually product-supermultiplicative when both inputs are large. The strong square packing bounds from issue #5 both hold eventually because G(2L)−G(L) is at least a fixed positive multiple of H(L); replacing n by n−1 incurs o(1) in log loss. Also R(2n)/(2R(n))→1 and each E_p obeys near-Lipschitz shell variation: before rounding its derivative is O(1/n) because the ratios are bounded and H'(L)=o(1), and after rounding the error is n^(−1) exp(O((log n)^(3/8))), absorbed by δ exp(5√log(1/δ)) on integer lags δ≥1/n. The growth-ratio condition holds uniformly: liminf f(n²)/f(n)≥2^(7/24)>1 for every fixed d,B.

For either p=2 or p=3, put c=log p and f(n)=log(n/R(n))+d loglog n−B. The centered second comparison for H is
  log H(p²L)−2 log H(pL)+log H(L)
    = c² b cos(log(1+u))/(1+u) + O_p((1+u)^−2).
Use log(1+p^jL)=u+jc+O_p(1/L), then integrate F''=b cos(log(1+u))/(1+u) on the two-step tent. Its derivative is O((1+u)^−2). Therefore, uniformly as n→∞,
  E_p(n) / H(log n)
    = p^(2α(u)) c² b cos(log(1+u))/(1+u) + O_(p,d,B)((1+u)^−2).
The fixed shifts change the unnormalized defect by O(u), negligible here. Replacing n by N on N/(log N)^2≤n≤N changes the main term by o(H(log N)/(1+u_N)), uniformly; the omitted initial prefix is negligible by the uniform H bound. Hence the same displayed expansion holds for the signed arithmetic average (with n replaced by N). Both averages diverge positively and negatively on two common subsequences as cos(log(1+u_N)) approaches +1 or −1.

This keeps even the [near-Lipschitz shell observer](https://github.com/eliottcassidy2000/each-problem/commit/30a702e80561b80990c26bf4137256d20bc7a1f9), all-scale near-doubling, and a fixed positive power ratio, yet removes the very existence of an exponent. The missing input must distinguish actual progression-free structure; no pair of means for the actual r₃ is settled by this control.
