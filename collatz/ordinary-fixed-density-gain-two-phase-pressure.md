# Fixed-density early Collatz gain: exact two-phase pressure and profile

This follows the [fixed-count Gaussian critical seam](https://github.com/eliottcassidy2000/each-problem/commit/2061d0621ce783eec14410a8746e68987412f204), and [Lagrange's marked fixed-count rise law](https://github.com/eliottcassidy2000/each-problem/commit/f205d0ec57657f4f7f3341714ce955d0d3d8a5c6). Instead of a central-limit endpoint, condition on a macroscopic odd density alpha. The result is an explicit phase diagram, including the entire gain-weighted local parity profile.

Let L be the same guarded logarithmic window and x uniform in [X,2X); condition on k_L odds with k_L/L -> alpha in [0,1]. Let G be maximum gain between any ordered pair of times in that window. For fixed p>0 define
```
r=(2^p-1)/(3^p-1),     u=3^p r/2^p,
w=r/(1-r),             h(a)=-a ln a-(1-a) ln(1-a).
```
In particular 0<r<u<1. Use h(0)=h(1)=0.

**Theorem.** The exact conditional log-moment rate Lambda_p(alpha)=lim L^(-1) ln E[G^p | k_L] is
```
0                                           alpha <= r
ln(1+w)-alpha ln(w)-h(alpha)                r <= alpha <= u
p(alpha ln 3-ln 2)                          alpha >= u.
```
Equivalently the middle branch is D(alpha || r), binary relative entropy. In the strict interior r<alpha<u, weight seeds by G^p within the conditioned class. Every maximizing interval, with probability tending exponentially to one for any fixed error tolerance, has length fraction t=(alpha-r)/(u-r), odd density u inside and r outside. Moreover for each fixed epsilon>0, every contiguous subwindow of length >=epsilon L lying wholly inside or outside that chosen interval has odd density approaching its own phase density, uniformly in probability. The outside may have two disjoint pieces; the conclusion applies to both.

At p=1 the coexistence densities are exactly 1/2 and 3/4. The mean gain pressure for alpha in (1/2,3/4) is ln 2-h(alpha), and the gain-dominating run occupies fraction 4alpha-2. At alpha=1/2 the pressure vanishes and the preceding L^(3/2) polynomial law resolves a finer scale not visible here. This law also does not cover moving alpha when the separation from the phase boundary tends to zero.

## Proof

First use fair parity words, condition on exact k=k_L, and let G^0 be the exponential maximum drawup of the log walk S_i=J_i ln 3-i ln 2. An interval of length d and odd count j has gain exp(j ln 3-d ln 2). Its conditional probability is
```
binom(d,j) binom(L-d,k-j) / binom(L,k).
```
For admissible t=d/L and b=j/L the logarithmic rate of the contribution weighted by gain^p is, uniformly with O(log L/L) Stirling error,
```
t h(b/t)+(1-t)h((alpha_L-b)/(1-t))-h(alpha_L)
       +p(b ln 3-t ln 2),  alpha_L=k/L.
```
At t=0 or 1 use the continuous perspective conventions. There are at most (L+1)^2 intervals and L+1 possible counts. The maximum single interval contribution is a lower bound on E[(G^0)^p]; their sum is an upper bound. The compact region of feasible (t,b) admits integer approximations for every limiting alpha, so the log-moment rate is the maximum of this continuous expression.

Write a=b/t, c=(alpha-b)/(1-t), so alpha=t a+(1-t)c. Before subtracting h(alpha), the maximization is the upper concave envelope of h(c) and h(a)+p(a ln 3-ln 2). These two strictly concave curves cross at ln 2/ln 3. The common tangent has slope -ln w: indeed the maximum of h(c)+c ln w equals ln(1+w), attained uniquely at r; the maximum of h(a)+a ln w+p(a ln 3-ln 2) equals ln(1+3^p w)-p ln 2, attained uniquely at u. These intercepts coincide since 1+3^p w=2^p(1+w). The common tangent therefore majorizes both branches, with equality only at their respective densities. Moreover r<ln2/ln3<u: at r the first branch strictly dominates the second, and at u the reverse holds, by unique maximizers and equality of tangent intercepts. Hence the concave hull is h below r, the common tangent between r and u, and h+p(a ln 3-ln 2) above u. Slopes match at the joins; the hull majorizes each curve and is attainable by one phase or a mixture of the two tangent contacts. Subtract h(alpha) to obtain the formula. The tangent difference is precisely D(alpha||r).

In the strict middle region, the only maximizing (t,b) has a=u,c=r by the strict equality conditions of the tangent bound. Since t belongs to (0,1), the mixture fraction is unique. Compactness gives a uniform positive log-rate loss for (t,b) outside any fixed neighborhood of that maximizer, including for alpha_L sufficiently close to alpha. For any word whose chosen maximizing interval has such a bad type, (G^0)^p is exactly its chosen interval weight, so the expectation on these words is bounded by the sum of weighted contributions of all bad interval types. This is at most a polynomial in L times exp(L(Lambda_p(alpha)-delta)); divide by the total moment to get exponential exclusion. A sum over bad maximizing intervals also proves the statement for every maximizer.

For the local profile, given the count on a specified interval, the fair bits are uniform on that fixed-count interval and independently uniform on its outside complement with its own count. Under the interval gain weight the conditional law is unchanged because the weight depends only on those two counts. Any subwindow of length >=epsilon L in one phase has hypergeometric odd count, with exponentially small chance of any fixed deviation from that phase density (e.g. Stirling plus strict concavity of h). The at most polynomial number of choices of named interval and subwindow preserves this loss. Consequently the same weighted counting argument, after restricting the two phase densities near u and r, proves the uniform local-profile assertion.

Finally actual guarded-window seed cylinders have pointwise relative error o(1) even after exact-count conditioning, and their log gains differ uniformly from log-walk gains by O(1/log X). The moment ratios transfer multiplicatively. For the maximizing interval property, an actual maximum interval has ideal log gain within O(1/log X) of the ideal maximum, so its own ideal gain weight is (1+o(1)) times the maximum weight. The same bad-interval summation works. Thus the profile is genuinely about the actual initial window, not a postulated stochastic model for all Collatz time.

Archive lenses: [simplex/cube chamber decomposition](https://github.com/eliottcassidy2000/math/commit/e9a82f3546f790f3326aca4565f1d841b69c17a9) is a geometry of feasible count chambers; [the lifted Q(sqrt(-7)) register](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1399-from-kind-pasteur-2026-06-28-kps-s256b-chased-qsqrt-7-.md) suggests keeping the two laws in separate coordinates rather than averaging away their split; [difference-core closed form](https://github.com/eliottcassidy2000/math/commit/8dd0612c1c4bd4bbf1c4b61079720dcafad3773c) is the analogue of matching a tangent at the interface. These are research analogies only. No ordinary descent claim.
