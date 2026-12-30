# Complete moment phase diagram of the physical running-minimum price proxy

2026-12-30. Continuation of the pinned Principia / 7/4 bridge. This theorem is for the finite parity-word proxy; the real escaping price is bounded above by it. No claim that there are escaping orbits, nor that the actual price has a matching lower bound.

## Proxy and exact shell
Use shortcut Collatz (odd x -> (3x+1)/2; even x -> x/2). Let O_t count odd steps through time t, theta=log_2 3, S_t=t-theta O_t, M_L=max_{0<=t<=L} S_t, R_L=M_L-S_L. Define P_L=2^(-M_L)=min_{t<=L}3^O_t/2^t. For an odd hypothetical escape a, Principia Discharge.debt_step and debt_lower (pinned ledger row collatz-ledger-u-ad7acb0ea33e2686522b4384) imply p(a)=1/debt(a)<=P_L(a): at the next odd date after t the cumulative odd gain is no greater than the t-date gain, and d(a)>=d(a_j)/G_j>=1/G_j. This also follows from our [exact debt-series bridge](https://github.com/eliottcassidy2000/each-problem/commit/cd817fae911608ae6251d313d88d6bf2b82baccc).

Each L-bit shortcut parity word occurs exactly once on the full integer shell [2^L,2^(L+1)). Hence its proxy moments are finite iid Bernoulli moments, with no independence assumption on an infinite physical orbit.

Put q=1/theta=log_3 2, u_c=log(q/(1-q))/log 3=0.48807713209387166..., beta=H_2(q)=0.9499555271883305..., r=2^(beta-1)=0.9659065532334377..., and A(u)=(1+3^u)/2^(1+u). For each fixed real u>0, as L tends to infinity,

    E[P_L^u] =
      Theta(A(u)^L)                  if 0<u<u_c,
      Theta(r^L / sqrt(L))           if u=u_c,
      Theta(r^L / L^(3/2))           if u>u_c.

In particular A(u_c)=r. Multiplying by 2^L gives exact-order shell sums. The phase transition is a threshold in the *moment power*, not the spatial discount beta. This extends [Riemann's u=1 running-minimum theorem](https://github.com/eliottcassidy2000/each-problem/commit/32218e31965c535e0f6165679a3c8aaac0f368a4) and [Euler's half-power estimate](https://github.com/eliottcassidy2000/each-problem/commit/b091e044426023d51687eb99443cf7a52ca8fd50).

## Proof
Under the probability law with odd-bit probability q_u=3^u/(1+3^u), the Radon-Nikodym identity on words is

    E_original[P_L^u] = A(u)^L E_{q_u}[exp(-u log(2) R_L)].

R_L has the law of the maximum of the reversed negative increments, including zero. For u<u_c, those increments have negative mean. Choose a sufficiently small h>0 such that E exp(h(-Delta S))<1. A union bound gives Pr(R_L>B)<=e^(-hB) sum_{k>=1}(E exp(-h Delta S))^k, uniformly in L. A fixed B makes the right side <=1/2, giving a positive lower bound on the transformed expectation. Its upper bound is 1.

At u=u_c the tilted increments are bounded, centered, nondegenerate. We use the following elementary bound for either sign of these increments. For a>=0 and n>=1,

    Pr(max_{j<=n} X_j <= a) <= C(a+1)/sqrt(n).

Proof: stop on exit from [-B,a+1) with B=sqrt(n). If b bounds jump size, optional stopping gives E X_tau=0 and E X_tau^2=sigma^2 E tau. Finiteness follows, for example, from a fixed finite run of positive jumps exiting any bounded interval with positive probability. Since -B-b<=X_tau<=a+1+b, the product (X_tau+B+b)(a+1+b-X_tau)>=0 gives E tau<= (B+b)(a+1+b)/sigma^2. The lower-exit probability is <=(a+1+b)/(B+a+1+b). Survival through n is contained in lower exit or tau>n; Markov yields the desired estimate. For fixed a=1 there is also a lower survival bound c/sqrt(n): take B=C_0 sqrt(n) large. The probability of eventual lower exit before upper exit at +1 is >=1/(B+b+1) by E X_tau=0. If that lower exit is after n then survival has already occurred; if it is before n, Kolmogorov's maximal inequality from the lower exit gives probability >=1/2 of avoiding +1 until time n, choosing C_0 large. Thus the Laplace expectation of the maximum at any fixed positive parameter is Theta(n^-1/2). This proves the critical line.

For u>u_c, tilt instead by q=q_{u_c}. The exact form is

    E_original[P_L^u] = r^L E_q[ exp(-(u-u_c) log(2) M_L -u_c log(2) R_L)].

The two-boundary estimate under q is

    Pr(M_L<=a,R_L<=b) <= C(a+1)(b+1)(a+b+1) L^-3/2   (a,b>=0).

Split into three blocks of lengths comparable to L. The first requires max<=a, the reversed last requires its negative-increment max<=b; these independent events each have the above survival bound. Conditional on the first and last blocks, the middle endpoint must lie in an interval of length a+b, since -b<=S_L<=a. Its binomial local probability is O((a+b+1)/sqrt(L)) by Stirling (support spacing theta). Multiply the bounds. Summation over integer bins of M and R proves the upper bound at fixed u>u_c.

For the lower bound select the endpoint S_L in [-theta,0], using O_L=ceil(L/theta). Under q it has probability Theta(L^-1/2) by the binomial local estimate. At least one cyclic rotation of every such word has all partial sums <=0 (start after a global maximum of partial sums indexed 0,...,L-1). All rotations preserve tilted probability, so at least 1/L of this endpoint mass has M_L=0 and R_L<=theta. This proves the lower bound. The equality and inequalities here are for the proxy, not the unknown set of physical escape seeds.

## Spatial moment consequence
For the set B of hypothetical unbounded positive odd seeds, the sum of p(a)^u/a^s is bounded by the full-shell proxy sum. It converges for:
- 0<u<u_c: s>1+log_2 A(u);
- u=u_c: s>beta;
- u>u_c: s>=beta.

At these boundaries the full-shell proxy diverges in the first two regimes, but the real price may be smaller. At u>u_c, s=beta the tail beyond 2^J is O(J^-1/2), independent of a selected basin. This rigorously explains why Euler's exponent 19/20 works at u=1/2, and why the critical spatial price is summable for all u>0.488077..., not just half or one. Exactly at u_c, the proxy loses a full factor L and this endpoint argument cannot remove the spatial discount.

Sources: [Principia v2 revision](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d); [seven/four marked first drop](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-marked-first-drop-sharp-exponential-and-power-rate.md); [signed inverse entropy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-cycle-016-collatz-inverse-entropy-signed-rail.md); [marked record persistence](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/consecutive-farey-clearance-persistence-dilogarithm-record-law-20261228.md).

The next physical step is to replace the ambient spatial discount by a bounded-load marked transport on the terminal bank. No unweighted opposing quadratic estimate or cycle exclusion follows.
