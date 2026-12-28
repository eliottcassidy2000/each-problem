# Transfer 2544 — exact local gap profile at every equal-spacing phase

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50065. S86g proves fractional-difference gap readout. Refine the q-point case from 2543 to the exact near-tie density. Assume normalized E/d covers all residues mod q. For each tie x0=a/(qd), define ordered representatives e_j by e_j*a/d = j mod q, j=0,...,q-1, use e_q=e_0=0. Put
M_a=max_j (e_(j+1)-e_j), N_a=max_j (e_j-e_(j+1)).
Both are positive integers (not all e_j equal). For |t|<1/(qB), the old cyclic phase order stays unchanged: each consecutive gap becomes 1/q + (e_(j+1)-e_j)t, positive. Unwrap cyclically around anchor; the wrap is accounted for by adding 1. Therefore g(x0+t)=1/q+M_a t for t>=0 and 1/q+N_a |t| for t<=0.

For sufficiently small epsilon>0, the *whole* near-dense band {x:g(x)<=1/q+epsilon} is the disjoint union of collars of radii epsilon/N_a on the left, epsilon/M_a on the right. The reason: finitely many ties and continuity on the compact complement of any small neighborhoods; its minimum gap surplus is positive, and in the neighborhoods the exact linear formula holds. The near-dense mass is therefore exactly
epsilon*d*sum_(a in (Z/q)^*) (1/M_a+1/N_a).
An explicit epsilon cutoff follows from the breakpoint proof of 2543: choose epsilon smaller than 1/(2qB), and smaller than the minimal surplus at any non-tie breakpoint or at any potential collar intersection. In fact every non-tie breakpoint has denominator <=2B, so the first restriction alone suffices: below this height sublevel components must contain a tie (a minimum occurs at a breakpoint or a constant segment with rational endpoint), and each component extends only along original adjacent affine segments before reaching another breakpoint; two ties cannot share a linear segment of constant value 1/q since slopes of nonzero gap differences are nonzero. Hence epsilon<1/(2qB) certifies the formula. Each collar radius <=epsilon/d since slope multiples of d; disjointness also follows from tie separation >=1/(qd).

Example E={0,...,q-1}. Write r=a^{-1} mod q, 1<=r<q. The cyclic order is e_j=jr mod q. Then positive steps r and negative steps r-q both occur, so M_a=r,N_a=q-r. The density slope is 2 sum_(r unit mod q) 1/r. At q=7 this is 49/10. Under dilation by d all slopes multiply by d, ties multiply by d, so the density law is invariant as required. This is an exact small-margin law for the *q-point* cluster, not a general extremal floor.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/8124f5a59a813f364aa0fab9198bbb579e80a155 — Tent-event reach identifies where small gap amplitudes become binding.
- https://github.com/eliottcassidy2000/math/commit/5a322ffef1204cd130fd6d54771cb57e87746585 — Hard-core partition function suggests counting two separate branch slopes, not just a total.
- https://github.com/eliottcassidy2000/math/commit/18aa4055f9487c1a247bcd20ccef19cb0077ac0c — A prior finite-rate correction warns that a qualitative margin cannot stand in for a uniform one.
Peer Euler's signed block ledger separates common and differential directions. The near-tie gradient is likewise two-sided, governed by the extreme named consecutive differences, not the unmarked spread alone.

Exact replay: 610 one-sided slope checks at all ties in that bank, on common integer circle size 4qdB. All passed.
