# Raw first-hit fences for all heights of a thin target, including growing smooth sets

The [polynomial raw first-hit decoder](https://github.com/eliottcassidy2000/each-problem/commit/510517e6eda99671a9bb0fcd8212dcd6724fc7a7) and [peer's weighted sparse target observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798460361064989) remove the height restriction entirely for sufficiently sparse targets. In particular a density-one subset of polynomial sample roots has the full first-hit-to-1 raw delay before reaching *any log M-smooth positive integer*, however large, not just powers of two below the decoder cut.

Use the notation of the polynomial raw-time theorem: P degree D>=2 positive leading, n=a+qj in [M,2M), N>=M^rho samples, S=(D-1)log_2 M+log_2 q, forced odd count k_*, l=log_2 3, b=l-1. Let x,lambda be certified uniform inverse weights, p=log_2(1/x), A=(log_2 lambda+b p)/(2+b), kappa=p-A with 0<kappa<1. For fixed w<(1-kappa)/A, consider raw horizon

T=S+(1+l)k_*+[(1+l)/2+w]log_2 N.

Let E_M be an arbitrary family of positive integer targets (possibly depending on M). If its count up to M^C is N^{1-epsilon0} or less for some epsilon0>0 and its sum of y^-kappa there is N^{o(1)}, where C is any fixed exponent bounding the reachable heights up to T, then only o(N) sampled roots can first reach E_M within raw time T. In fact the theorem holds with weighted mass N^{sigma+o(1)} if kappa+A w+sigma<1. The target set need not have a finite maximum or consist of small states.

## 1. Before the physical spacing cut

Use the same net-clock cut Z>=S-epsilon log_2 N as in the previous raw theorem, with epsilon>0 chosen small. The normalized intercept before and at the cut is o(2^S), independent of whether a target has been reached. Therefore if any target y∈E_M is first reached BEFORE the cut (or at it), each y and pair of elapsed shortcut time/odd count determines at most one input root by the spacing decoder

2^v y/3^k = P(n)+I_v.

There are polynomially many in log M possible times and counts (the horizon is O(log M)). The input height is O(M^D), and every shortcut step on a positive integer increases the state by at most a factor 2. Thus the reachable y under this horizon are all <=M^C for some fixed C depending on the parameters, independent of E_M. The first part of the hypothesis now makes this pre-cut count o(N), without requiring that the target lie below the cut. This argument also counts possible inputs already belonging to the target at time zero.

## 2. After the cut

On the typical forced-plus-free prefix, as before the raw cut cost is at least S+(1+l)k_*+[(1+l)/2-epsilon-o(1)]log_2 N. The cut vertex U has log_2 U=(1+epsilon)log_2 N+O(1). If the first target y occurs after the cut, the intervening states are distinct, whether y<U or y>U. The physical height relation with h=log_2(U/y), which may now be negative, is still exactly

E=h+bJ+O(loglog M).

The remaining raw budget is (w+epsilon+o(1))log_2 N. Using E+2J and the certified inverse bound, with log_2 lambda+b p>=0, yields pointwise (up to N^o(1))

count of suffix inverse words from y
 <= N^[kappa(1+epsilon)+A(w+epsilon)+o(1)] y^-kappa.

The algebra does NOT need h>=0; if the raw upper bound for J is negative, no such suffix exists and the inequality is trivial. For each suffix word the endpoint U at cut is pinned, and its root is decoded by spacing as before, with polylogarithmic many count/cut choices. Now sum y^-kappa over E_M∩[1,M^C]. Choosing epsilon small gives o(N), precisely by kappa+A w+sigma<1. Together with section 1 and the atypical prefix count the theorem follows.

## 3. Applications: unbounded powers and logarithmic smoothness

### Fixed multiplicative monoids

For any fixed finite list of primes P0, let E be the set of positive integers whose prime factors belong to P0. Its count below M^C is O((log M)^|P0|) by bounding each exponent. Also sum_{y∈E} y^-kappa = product_{p∈P0}(1-p^-kappa)^-1 < infinity. Thus the entire E, with no height restriction, obeys the full raw first-hit-to-1 delay. In particular this holds for ALL powers of 2, including powers exceeding the initial polynomial value or the sample-scale cut height. This is a stronger first-entry claim than eventual hit of 1, but still only a lower bound on rapid entry.

### Growing smooth targets

Take E_M={positive integers having no prime factor >log M} (any fixed constant multiple of log M works). No prime number theorem is needed. For every fixed z>0 the Euler product over p<=log M satisfies

log product_{p<=log M}(1-p^-z)^-1 = O_z(sum_{j=2}^{floor(log M)} j^-z) = o(log M).

For z<1 this sum is O((log M)^(1-z)), and for z>=1 it is O(loglog M) or O(1). Rankin's bound gives

# {y∈E_M : y<=M^C} <= M^(C z) product_{p<=log M}(1-p^-z)^-1.

Because z>0 is arbitrary, the count is M^o(1)=N^o(1), using N>=M^rho. With z=kappa the same Euler product bounds the weighted sum by N^o(1). Thus even this growing set has no additional exponent cost. This applies for any fixed certified pressure and all critical progressions satisfying the earlier forced-prefix theorem. It does not say whether a given integer ever enters the smooth set, only that most sampled polynomial roots cannot enter it too early.

## 4. Scope and connections

For cubes selected up to N^delta, the peer's below-cut weighted criterion may indeed give full allowance (1/3<kappa for the numerical bank). Without a height restriction the pre-cut cardinal bound matters; e.g. P=n^3 itself starts in the cubes, so a universal unrestricted cube assertion would be false. This is why the physical spacing ledger, not only weighted target mass, is required.

Three archive lenses: [exact reconstruction/residual in lossless PCA](https://github.com/eliottcassidy2000/math/commit/4399aa05203db45fbeb3b119fca3f3426209416b) distinguishes approximate carriers from a decoder; [level-7 lift sieve](https://github.com/eliottcassidy2000/math/commit/bb66d715098ba9fb056163b01db0971022221cd8) suggests using a multiplicative support restriction rather than an interval count; [Collatz shell-revisit audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3110-from-opus-2026-09-26-opus-s9-collatz-oscillation-2.md) distinguishes first crossing from later returns. All target counting and Rankin estimates are proved directly, and the inverse pressure is the existing certified input. No global Collatz argument follows merely from slow entrance into a growing sparse set.
