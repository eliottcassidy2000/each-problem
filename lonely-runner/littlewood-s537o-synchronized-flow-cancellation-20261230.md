# Exact half-period synchronization and nonzero-support cancellation (S537o)

Transfer 1827: [Oracle S537o](https://github.com/eliottcassidy2000/math/commit/5d477d4b16bc6f1967ad3850dba0d2b4b3361010). Independently audited by arithmetic_bridges. The archive's weighted dipole language is useful as a register, but it claims too much: nonzero modular flow count does not imply nonzero signed inside debt. No unrestricted LRC result.

Fix threshold 1/n, n≥3; write g(x)=1 if ||x||≥1/n, else 0, and μ=1−2/n. Let U be a nonempty set of old integer speeds and w a new positive integer speed. Partition the period [0,1] into individual chambers by every old boundary (kn±1)/(nv), v∈U, together with endpoints 0 and1.

## Exact chamber gate
The centered primitive H(x)=integral_0^x (g(s)−μ) ds is periodic and vanishes precisely at integer and half-integer x. Indeed on [0,1/n] its slope is −μ<0; on [1/n,1−1/n] it rises with slope 2/n and crosses zero at 1/2; on the last band it falls to zero at 1. Thus the new status flag has its uniform mean on *every individual old chamber* iff n·lcm(U) divides 2w.

Proof: mean on each chamber is equivalent to H(wb)=H(wa) across every successive pair of endpoints. Starting at zero forces H(wt)=0 at each old boundary. In particular t=1/(nv) for every v, requiring nv|2w. Conversely this divisibility sends every old boundary to a half-integer phase of w. This is a necessary and sufficient test for individual chambers, not for unions of chambers with equal flags, where additional cancellations may occur.

Consequently the new flag is independent of the entire old status vector under uniform time: sum over all chambers with a specified vector. Recursively append synchronized multiples to make arbitrarily many additional indicators mutually independent of one another and of all old indicators, at this fixed threshold. Every centered mixed moment involving the newest independent flag vanishes. Full safe mass gains exactly the factor μ on each addition.

## Full harmonic support yet zero signed moment
Take n≥5, U={1,...,n−2}, and choose any sufficiently large w with n·lcm(U)|2w. The bank is primitive. Put q=n/gcd(n,2). Among old speeds there are at least two units modulo q (for odd n, 1 and2; for even n, 1 and q−1). By [S531's exact modular support gate](https://github.com/eliottcassidy2000/proven-conjectures/commit/0ffe39dc4e14f3578244634e8c2cfad4e3b43ca6), full support exists; it also lifts to integer frequencies with zero weighted sum since the speeds are primitive: adjust residues by q times an integer Bézout solution. No lifted frequency is zero or a multiple of q. Nevertheless the full centered expectation is exactly zero by synchronization.

At n=5, (1,2,3,15k) has 48 nonzero modular flows when k is a positive integer (three units mod5, one inert). The count is 4(4³−4)/5. At n=6, (1,2,3,4,36k) has eight (three units mod3 and two inert), namely 2²(2³−2)/3. The full signed enumerators cancel despite actual accessible harmonics.

## Cancellation without independence
At n=6 the bank (1,2,3,5,10) has twelve full-support modular flows, and exact zero full centered moment, but its last flag is not independent: covariance of flags 1 and10 is −1/90. The full-order signed cancellation is therefore stronger than an independence-based explanation. A direct integer chamber histogram verifies these results:

| n and speeds | Grid denominator | Time counts by number of safe flags, from zero upward |
|---|---:|---|
| 5: 1,2,3,15 | 150 | 8,16,46,68,12 |
| 6: 1,2,3,5,10 | 180 | 6,6,10,74,68,16 |

The centered moment multiplied by denominator times n^(n−1) is Σ_s count_s 2^s(−(n−2))^(n−1−s), zero in both cases. The pair covariance uses the same exact two-speed grid. For the first example the new speed satisfies the sharp half-period condition, while the second does not.

The modular count concerns a weighted congruence, not ordinary unweighted graph incidence; standard bridgeless graph flow theorems do not automatically imply the weighted count or a signed Fourier inequality. Likewise the centered integral is the limit of suitable Fourier sums (e.g. Fejér regularizations by dominated convergence, since finite products of bounded Fejér means converge almost everywhere), not an unsigned flow count. Zero support implies zero centered integral; the converse is false, even for primitive distinct banks.

Archive links: S531 modular support gate, [S534o's density and height law](https://github.com/eliottcassidy2000/each-problem/commit/6ef66050a7fd35e1f380cd04efa46d337858f50c), [S536o's quantized observer collision](https://github.com/eliottcassidy2000/each-problem/commit/0a6d97cde061f49b46602a0f8a2163fb2ec9de76). The distinction here is support vs signed mass vs independence, with an exact sharp arithmetic gate for the last.
