# Synchronized pairs: exact fork-time tail constant and actual spatial saturation

Independent continuation of [fixed-shift Foster synchronization](https://github.com/eliottcassidy2000/each-problem/commit/95bcc4d23975cab2104638ee1f85eb38b76e7d62) and [Hadamard's spatial corollaries](https://app.slack.com/archives/C0CR5PHT4LR/p1798273677667819). All notation from that proof: X_k is the nonnegative integral offset at successive returns of the slope gap to zero, 0 absorbing; N is the number of complete excursions until synchronization. An excursion counts its initial fork and final down fork in the fork-time clock. Its common-parity waits are excluded from this clock. Write F for the total fork count until equal-count synchronization.

## Theorem: sharp asymptotic in fork time

For every fixed nonzero d,

  Pr_d(F>n) ~ E_d N * sqrt(2/pi) n^(-1/2).

In particular the physical-time survival has liminf sqrt(n) Pr_d(tau>n) >= E_d N sqrt(2/pi). The exact constant is an expected *named* return count, and need not equal the universal lower-bound constant 2 sqrt(2/pi). The proof requires no independence between the stopping index N and the earlier excursion lengths. 

### Exponential return-count tail

The preceding proof gave E[V(X_(k+1))|X_k=d]<=a V(d)+B with V(d)=d^beta and a<1. Set W=1+V; outside a finite S containing 0, E W_next<=lambda W for lambda<1. If H is the first return-index hitting time of S, then E[W(X_k) 1(H>k)]<=lambda^k W(d) by induction. Thus Pr(H>k)<=lambda^k W(d); H has an exponential moment for sufficiently small theta>0, bounded by C_theta W(d). This is the killed moment, not an unconditional stationarity assumption.

From any d in finite S the common-even descent explicitly reaches 0 within B0 excursions with probability >=delta. Run B0 excursions, absorbing if possible. On failure wait to S again. The conditional expected W after B0 is bounded uniformly over S by the global linear drift. Hence the episode duration B0+H has a uniform exponential moment at some positive theta0, unconditionally on its failure. By dominated convergence and finiteness of S, for sufficiently small theta>0 the expectation of exp(theta(B0+H))*1(failed attempt) is at most 1-delta/2, uniformly over starting states. The successful episode has duration <=B0. Iterate by the strong Markov property at the finite-set entries; summing the resulting geometric series gives E_d exp(theta N)<infinity for every fixed d, including initial entrance. This is a return-count statement and does not give finite physical mean.

### Stopped heavy-tail sum

Let L_i be the number of forks in excursion i, continued with independent dummy simple-walk excursions after absorption. Conditional on the entire previous physical excursion history, L_i always has the ordinary first-return distribution for simple symmetric walk from 0, since the first fork leaves 0 and all subsequent fork directions are independent fair bits. Thus the L_i are iid and Pr(L_i>n)=binom(2 floor(n/2),floor(n/2))/4^floor(n/2) ~ sqrt(2/pi)n^-1/2. Critically the event {N>=i} is decided BEFORE this excursion, although {N=i} need not be independent of L_i. F=sum_(i<=N) L_i.

For a fixed K, the events A_i={N>=i,L_i>n} for i<=K each have probability Pr(N>=i)Pr(L>n), and pairwise intersections at most Pr(L>n)^2 by the unconditional iid extension. Bonferroni yields liminf Pr(F>n)/Pr(L>n) >= sum_(i<=K) Pr(N>=i). Let K increase to infinity: the lower constant is E N.

For the upper bound choose K=ceil(C log n) so Pr(N>K)=o(n^-1/2) by the exponential moment, and h=n^(3/4). If N<=K and F>n, either some i<=N has L_i>n-h, or at least two of the first K lengths exceed h/K (if at most one does and all <=n-h, the sum is <= n-h+(K-1)h/K<n). The first event has probability at most E N Pr(L>n-h) by predictability and union bound. The second has probability at most choose(K,2)*Pr(L>h/K)^2=O(K^3/h)=o(n^-1/2), regardless of the stopping rule. Since Pr(L>n-h)/Pr(L>n)→1, this gives the claimed constant. Physical tau>=F proves its liminf. It does not identify the exact corresponding physical-time constant, because common-run lengths depend on the marked offset.

The negative departure gate forces at least two excursions in expectation (waiting for first positive departure is geometric with mean2), but positive departures need not synchronize. For d=1, even a positive branch may fail: choose first (0,1), then (0,0), (0,1), (0,0), (1,0), (1,0). The successive (j,b) are (1,2),(1,1),(2,2),(2,1),(1,-1),(0,-1), so the very first positive excursion fails with probability at least 1/64. In particular E_1 N>2. The exact fork constant is therefore a natural next numerical target: solve the stopped return-chain Poisson equation E_d N=1+sum_{a>0}P(d,a)E_a N. This equation alone is not a finite numerical certificate.

## Ordinary spatial consequences (distinct versions)

Use t=floor(log2 X-K log2 log X) for any fixed K>1. Each finite-deadline event is a union of x mod2^t cylinders and the empirical error on [1,X] is <=2^t/X=O(log^-K X). By the preceding proof, for all 1<=d<=D the unsynchronized pair fraction is O(log(2+D)/sqrt(log X)+log²(2+D)/log X+log^-K X), call this epsilon. If D=exp(o(sqrt(log X))), epsilon→0. Summing over d and Markov gives: except for an O(sqrt(epsilon)) fraction of x, at least 1-sqrt(epsilon) of the D offsets match x's same tagged endpoint by t. This allows holes.

Separately use d=1 only. Breaks between adjacent x,x+1 have density Theta(1/sqrt(log X)) by the two-sided fixed-shift theorem and negligible dyadic sampling error. Every interval of L+1 vertices that contains no break is synchronized by t, via transitivity of the endpoint and count tag; at most L times the number of breaks many start sites fail. Thus for L=o(sqrt(log X)), almost every entire short interval synchronizes. The maximal contiguous unbroken components partition [1,X], and their average component size is Theta(sqrt(log X)); noncontiguous components may share a tagged endpoint, so this is only a contiguous run statistic. Shortcut synchronization also agrees at ordinary time t+k because both odd counts equal k.

The two spatial statements do NOT force every component to meet 1. A density-one set of locally homogeneous windows can still have sparse boundaries dividing distinct basins. The paper's large-deadline population constraints and the global Collatz question are not solved.

Archive perspectives: [confined windows and nonuniform states](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Here the exact tail constant uses stopping before the next excursion, not conditioning on its terminal mark.
