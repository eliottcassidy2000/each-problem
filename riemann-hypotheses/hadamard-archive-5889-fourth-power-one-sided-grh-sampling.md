# Fourth powers really suffice for the one-sided GRH remainder: exact optimal sampling gap

Archive rotation 5889. Source [odd-square windows and GRH reflection receiver](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_square_windows_grh_reflection_20261208/README.md) used elementary derivative control to sample at odd squares. Here the one-sided sign permits a stronger quadratic gap bound, exact minimax mesh geometry, and a sharp synthetic converse. This merges [late receipt transport](hadamard-archive-5873-all-age-late-transport.md), [sharp hidden Riesz gap](hadamard-archive-5872-sharp-hidden-riesz-spline.md), neighbors [odd polygon trace](../fermat-primes/hadamard-archive-5888-odd-trace-vs-matrix-return-census.md) and [pentagon Jacobian](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pentagon_jacobian_collatz27_divisor_exchange_20261208/README.md). The user repeatedly asked whether fourth powers were the sufficient discrete shelf; for this precise one-sided observation problem they are.

## The exact convex reciprocal-time upper envelope

Let lambda(n)>=0 be locally finite receipt weights, c>0, C a constant. For X>0 define
       W(X)=sum_(n<=X) lambda(n)(1/n-1/X),
       R(X)=W(X)-c log X-C.
The input points n can be positive real or integer. Set u=1/X. Then W(1/u)=sum_n lambda(n)(1/n-u)_+ is convex in u, because all lambda nonnegative. No prime estimate is needed. In this variable R=W+c log u-C.

Fix a<b and put u=(1-theta)/b+theta/a, 0<=theta<=1. Convexity gives the sharp upper bound
       R(1/u) <= (1-theta) R(b)+theta R(a)
                  + c[log u-(1-theta)log(1/b)-theta log(1/a)].
Equality everywhere is achieved if W is affine between the reciprocal endpoints (no receipts strictly between a,b). Taking r=b/a>1, the last bracket is log(1+theta(r-1))-theta log r. Its exact maximum, at u/(1/b)=(r-1)/log r, is
       g(r)=log((r-1)/log r)-1+log r/(r-1).
The maximizing point is the reciprocal logarithmic mean, NOT the arithmetic midpoint in ordinary X. The interpolation error also obeys
       0<=g(r)<= (r-1)^2/8,
and g(1+h)=h²/8+O(h³) as h->0. The bound follows from log'' on [1,r]: magnitude at most1, and the ordinary linear-interpolation error with a twice differentiable integrand is at most theta(1-theta)(r-1)²/2. Equivalently subtract the matching quadratic envelope and use concavity. These results hold under nonnegative weights without knowing any prefix derivative; the SECOND-ORDER improvement comes from the one-sided convex direction, rather than guessing that the actual prime discrepancy is small.

## Consequence: fourth-power samples give an equivalent one-sided Dirichlet GRH criterion

Use exactly the admissible family (d,q), nonnegative lambda(n)=Λ(n)(1-(n/d))1_(n=1 mod q), c=1/phi(q), remainder constant C in the archived [one-sided criterion](https://www.pmf.unizg.hr/_news/82685/grh.pdf#page=10), as described in the pinned [odd-square source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_square_windows_grh_reflection_20261208/README.md). The source criterion uses the eventual upper bound R(X)<=O_(q,d,epsilon)(X^-1/2+epsilon), for every epsilon>0, not necessarily a two-sided estimate.

It is sufficient to prove this bound at the **fourth powers X=j^4 alone**, or at any increasing cofinal sample mesh with consecutive gap b-a=O(a^(3/4+o(1))). Indeed both adjacent endpoints are comparable to a, and c g(b/a)<= c(b-a)²/(8a²)=O(a^-1/2+o(1)). The exact interpolation inequality fills the whole interval. Conversely GRH gives the archived fixed-modulus remainder estimate and therefore its restriction to fourth powers. Thus fourth-power endpoint inequalities in the same arithmetic family are equivalent via the known one-sided implication. No such upper bound for actual primes is proved here.

Even for a single modulus, raw two-sided Chebyshev sums or two-sided R estimates do not follow from this convex upper inequality alone; it is tailored to the sign in that criterion. This clarifies the genuine role of a quartic sampling shelf in the prior "fourth powers are enough" discussions, rather than treating 3/4 as a numerical echo.

## Optimal number and positioning of endpoint reads

For any mesh of k intervals in [A,B] containing the two endpoints, the exact worst-case extra upper excursion over the maximum of the sampled R values is
          c max_j g(b_j/a_j)
in the relaxed nonnegative receipt model. Upper is proved above. For tightness choose sampled R=0 and in reciprocal time define W to be the piecewise linear interpolation of -c log u+C at all the sampled knots. This is globally convex: slopes of successive chords of the convex function -log u are increasing. Extend W=0 to the right of the first (largest-u) knot with C chosen to give zero there; all jumps in slope are nonnegative receipt masses supported at the original knots, and on each finite interval there are only finitely many. Extend the mesh beyond B in ordinary time if desired by any sequence with ratios tending to1; the same construction is locally finite and has R tending to0 with S(t)=O(t) there. The sampled remainder is exactly zero while at each interior logarithmic-mean point the upper bound is attained. Thus sharpness uses physically positive receipts, not an unrestricted oscillatory error function. These receipts need not be prime weights.

For r>1, g(r) increases strictly: at each fixed interior theta the derivative of log(1+theta(r-1))-theta log r in r is theta(1-theta)(r-1)/[r(1+theta(r-1))]>0. The product of mesh ratios is B/A, so their maximum is minimized by equal ratios. This gives the exact minimax extra excursion
        c g((B/A)^(1/k)),
attained by a geometric mesh. Adaptive deterministic point reads within the same band cannot improve the worst case: fix their all-zero transcript, then construct the sharp nonnegative receipt measure on the resulting ordered nodes. This is a statement about the black-box relaxed receipt model, not an information bound for an algorithm using actual primality or an additional prefix derivative oracle.

For [X,2X], the optimal extra error is asymptotic to c(log 2)²/(8 k²). Meeting an absolute X^-1/2 error therefore needs and suffices in general k of order X^1/4. A sequence of fifth powers has relative spacing about 5/j; the sharp synthetic bumps then reach order X^-2/5 with zero sampled R (and S(t)=O(t)); thus the fifth-power mesh alone cannot give the desired implication in this general nonnegative model. Individual actual prime weights may carry stronger obstructions or restrictions, so this is not a theorem of impossibility about fifth-power samples for primes.

## Replays and transfer

Numerically checked 20,200 Jensen-gap inequalities across r=1.01,...,3 and theta=0,.01,...,1 against the exact logarithmic-mean peak formula and the quadratic bound (floating computations used only as illustration). For geometric band meshes k=4,8,...,256, k²*g(2^(1/k)) approaches 0.0600566267398, namely (log 2)²/8. The convex proof and synthetic construction, not the numerical checks, establish all-order exactness.

This complements [Riemann's sharp named quadrature mesh](https://github.com/eliottcassidy2000/each-problem/commit/32a3e621a35489c21458a51209e99fe5cae5cc06), whose constant h²/16 concerns TV of a derivative and a signed integral; our h²/8 local coefficient concerns a one-sided envelope in reciprocal time with positivity. It also meets the archived [all-age late transport](hadamard-archive-5873-all-age-late-transport.md) by retaining the actual nonnegative receipt direction, [sharp all-order hidden spline](hadamard-archive-5872-sharp-hidden-riesz-spline.md) by pricing a missed gap exactly, and the [positive pentagon frame](../moore-degree-57/hadamard-archive-5885-signed-pentagon-tight-frame.md) as another instance where a positivity identity supplies a new quantitative read. No assertion that one is a proof of the others. Next seek a fourth-power endpoint argument using the actual prime receipts, perhaps by cancellation between named consecutive reflection shells, not another interpolation improvement that ignores the prime-specific obstacle.
