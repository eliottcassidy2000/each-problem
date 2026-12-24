# Rounded Collatz: global signed carry shadow and cap-free positive-debt smoothing

2026-12-24. Follow-up to [the rate-three endpoint-return proof](https://github.com/eliottcassidy2000/each-problem/commit/9191470d79b3557d1bb0490563de41325ed374dc) and the independent Slack audit of its first-hit conditioning (message 1798148243.181539). The factor 3^(negative cap) in its positive-debt estimate is unnecessary. In fact the true high-debt carry has a one-sided real digit shadow at *every time*, not only first hits.

## Global ascent estimate

Write s_t for debt and w_t=B_t/3^max(s_t,0). With independent uniform digits e_t in {0,1,2}, the exact controller obeys

    w_t = (3/4) w_(t-1) - e_(t-1)/4 + C_t/(4·3^s_t),
    C_t in {0,1,2,5}, w_0=0.

This is valid in both sign charts, including the common s=0 boundary, by division of the two integer update formulas in [the reset theorem](https://github.com/eliottcassidy2000/each-problem/commit/1eb34d848f9f5bd476a2b09d26299748aaae2bdc).

Let lambda=3/4, v=1/5, a=734/729, theta=(6v-a)/36 >0. The [six-step drift census](https://github.com/eliottcassidy2000/each-problem/commit/95be2d82524091f6b127297306468edbe1f33cc3) bounds absolute conditional mean increments by a whenever |s|>=6. Apply the stopped six-step Hoeffding argument of the rate-three proof on BOTH exterior regions, always measuring signed ascent, not absolute debt. For R>=2, except on an event of probability at most 2(R+1)R^-4, every interval lying entirely in s>=6 OR entirely in s<=-6 has

    s_t-s_u <= v(t-u)+U,    U=6+(4/theta) log R.

For the negative region stop at the first block endpoint above -6; the mean and range bounds are unchanged. As before at most five unobserved steps cost at most six slack.

On this same event, for ALL 0<=u<=t<=R,

    s_t-s_u <= v(t-u)+A,    A=2U+12.                 (1)

Indeed if the interval stays in one exterior region use that bound. Otherwise if s_u<-6, charge the initial segment through the first hit of -6; if s_t>6, charge the final segment from the last hit of 6. These are disjoint (when both exist). If neither is needed, positive displacement is at most 12. In all other cases the remaining displacement between the central endpoints or endpoint-clamped values is at most 12, even if the middle path oscillates. If an endpoint lies in the opposite exterior region from the direction of the desired ascent, its contribution only reduces the displacement. This proves (1), without counting the number or length of intermediate excursions.

## The actual carry is close to the unrestricted real digit sum

Define the finite real shadow S_t=(1/4) sum_(i=0)^(t-1) lambda^i e_(t-1-i), so 0<=S_t<2. Iterating the exact recurrence from the root and applying (1) to each historical forcing term gives

    0 <= w_t+S_t
      = (1/4) sum_(i=0)^(t-1) lambda^i C_(t-i) 3^(-s_(t-i))
      <= D 3^(-s_t+A),   D=(5/4)/(1-lambda·3^v).  (2)

For positive s_t=k this gives the particularly simple integer estimate

    0 <= B_t+3^k S_t <= D 3^A.                    (3)

It holds simultaneously at every positive-debt time, with an error polynomial in R, independently of the largest past negative excursion. The error is nonnegative. In particular -2·3^k < B_t <= D 3^A. The sign and normalization matter: equation (3) is not an independence statement about the stopping time or the carry.

## A genuinely cap-free positive atom and dyadic residue estimate

As in the rate-three proof, the law of the infinite real sum S has Frostman exponent 1-eta for every fixed eta>0 by [Shmerkin's theorem 6.2](https://annals.math.princeton.edu/wp-content/uploads/annals-v189-n2-p01-s.pdf), with the distinct-word exponential separation already checked.

Take k>5A+10, a deterministic time t<=R, and suppose s_t=k and the good event through t holds. Applying (1) with u=0 gives t>=5(k-A)>4k. Equation (3) puts the unrestricted finite sum S_t in a deterministic interval of length D3^(-k+A) for any named B. Adding the independent real tail of length 2 lambda^t, less than 2·3^-k, and using the small-ball bound gives

    P(s_t=k, B_t=B, good through t)
      <= C_eta 3^(-(1-eta)k+(1-eta)A).             (4)

No initial-prefix conditioning is even needed now; the sum starts at the actual root. Restricting to first hit only makes the event smaller. Since the possible B are in an interval of length <=(2+D)3^k, summing (4) for any dyadic residue mod Q=4^m, m=floor(k/2), gives

    P(s_t=k, B_t=b mod Q, good through t)
      <= C'_eta 3^(eta k+(1-eta)A)/Q.              (5)

Thus the previous factor 3^L_R can be dropped completely. The same independent-future lazy-walk argument and record crossing as in equations (7)-(8) of the rate-three proof work unchanged:

    P(max_(t<=R)s_t >= L, good)
      <= C'_eta K(R+1) 3^(eta L+A)
          exp(-L³/(2916R²)),
    K=ceil(8R/L),

provided L²>=64R and L/2>5A+10. Negative cap H_R is absent from this inequality. The exceptional slope event is still O(R^-3). Positive sublinearity therefore has an independent proof, with no negative-debt tail as input. The unknown dependence C_eta on eta still prevents claiming a fixed polynomial positive-debt bound from this estimate.

## High positive debt has strictly negative carry, simultaneously

A separate elementary consequence of (3) requires no self-similar-measure theorem. Let k>5A+10 and set

    m = max(0, floor((k log 3 - log(4 D 3^A))/log(4/3))).

If B_t>=0 at s_t=k on the good event, then S_t<=D3^(A-k). Each one of the last m digits, if nonzero, gives strictly more than this threshold: its contribution is at least lambda^(m-1)/4 > D3^(A-k). Consequently those m digits must all be zero. They exist because m<=4k<=t. For named t,k the probability is at most 3^-m, without conditioning on either time/debt event. At any t<=R, k>=k0>5A+10 implies the same last m(k0) digits are zero, so

    P(exists t<=R: s_t>=k0 and B_t>=0, good)
       <= (R+1) 3^-m(k0).

For k0=ceil(6A+10+10 log R), the latter bound is summable in R. Therefore almost surely for all sufficiently large R, at every t<=R with s_t>=k0(R), the integer carry satisfies

    -2·3^s_t < B_t < 0.

This is an eventual logarithmic threshold for the *sign of the carry*, not a logarithmic bound on the positive debt itself. Endpoints of the real shadow are avoided using the actual terminal input digits, not a Haar hypothesis.

## Connections and scope

- [Raw-vs-predictive compression baseline](https://github.com/eliottcassidy2000/math/commit/c109c0df23c30af0b84bb6342d448173a52ab2a8): separate literal digit tape S_t from its residual carry, rather than attributing the whole joint register to a coarse entropy.
- [Tree-grid ladder and order-pattern witness obstruction](https://github.com/eliottcassidy2000/math/commit/574f839fc173fc7a7baaaa608e0a544d5c4ba88e): keeping the named terminal word turns a geometric condition into exact zero-symbol constraints; a pattern class alone is insufficient.
- [Perturbative shallow-witness margin](https://github.com/eliottcassidy2000/math/commit/35cac9354bcd130ff85ac7e4091e0365567c484f): the two competing slopes are literal, and lambda·3^v<1 prices the entire remote past.

The independent Slack audit correctly emphasizes that a named endpoint only restricts an unrestricted iid sum; the new shadow estimate makes that restriction global rather than first-hit-specific. The next aim is to exploit the strict negative carry and the full real shadow to obtain a quantitative positive-debt tail without requiring a shrinking Frostman exponent. Neither the sign theorem nor cap-free smoothing proves ordinary Collatz.
