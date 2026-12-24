# Synchronized pairs §§20–21: exact Farey-granularity support envelope

Read supplied Le–Nguyen–Nguyen–Duong, Synchronized pairs in the Collatz map, printed pp64–68: numerical sufficient bounds, Theorem20.6 local label counts allowing arrivals, concavity and concentration inequality (20.9), exact continuous two-budget relaxation (20.10), singleton test, second cutoff and two singleton inequalities. The paper explicitly distinguishes these lower certificates from the unproved upper bounds at arbitrarily late deadlines. This extends the two-budget relaxation by retaining the fact that passage shares are ratios of integers.

For notation as in §20.4, C=sum u_lambda², pi_lambda=u_lambda²/C, x_lambda=G_lambda/u_lambda, m=sum pi x, p=sum_{x>0} pi, d=1−c, b_d(x)=2dx−d²x². Under Theorem20.3 assumptions, b_d(eta)≤sum pi b_d(x). The source's max over arbitrary real shares under m≤M0,p≤P0 is P0 b_d(min(1,M0/P0)).

## 1. Exact bounded-denominator envelope

Assume all named label sizes u_lambda≤U, U positive integer, so every x belongs to the Farey grid
    F_U={j/u: 0≤j≤u≤U},
where rational duplicates are identified. Let B_U be the continuous interpolation of b_d between consecutive sorted grid points. For adjacent a≤x≤b (a<b),

    B_U(x)=b_d(x)−d²(x−a)(b−x).

This is concave and increasing (0<d≤1) because the consecutive chord slopes decrease. It equals b_d at the allowed shares. The exact relaxed maximum over arbitrary probability weights on allowed shares, with m≤M0,p≤P0, is
    P0 B_U(min(1,M0/P0)),
with zero when P0=0.

Proof. Add zero shares of weight P0−p by splitting the weights of existing zero shares. The new block has total weight P0 and mean m/P0. Concavity of B_U gives the bound, and monotonicity permits the displayed M0. Equality is attained by two adjacent grid values around that mean, with their convex weights multiplied by P0, and the remaining mass at zero. The case of a zero endpoint in the grid naturally uses less than the allowed support. This is exact for arbitrary weights on the bounded-denominator grid, NOT necessarily for the fixed physical weights u_lambda²/C of any actual list.

The improvement over continuous interpolation is exactly P0 d²(mu−a)(b−mu), mu=min(1,M0/P0), unless mu is a grid point. More generally any concave quadratic statistic A x−B x² has its analogous sharp grid envelope (if not monotone, maximize the envelope over the permitted mean interval). This applies to the signed square/linear combinations in §21 after their own hypotheses are respected.

## 2. Concrete sufficient threshold without a support assumption

Because every nonzero x≥1/U,
    sum pi b_d(x)≤(2d−d²/U)m.

Take the paper's twelve-word constants d=.66, eta0=.0007772374. At m≤.000778 and U≤266, the right-hand side is strictly below b_d(eta0), by exact rational comparison:

    (2d−d²/266)·.000778 < b_d(.0007772374).

Hence if at arbitrarily large deadlines the twelve-word passing mean is ≤.000778 and every marked label has at most 266 members, this alone implies convergence via the source's permanent-miss argument, irrespective of p. Compare the paper's m≤.000778,p≤.21 which is inconclusive in the continuous relaxation. This is a new sufficient **joint condition**, not a proof of either statistical bound. If U is bigger the general Farey interpolation remains valid; e.g. at P0=.21 the conditional mean lies near a denominator 270 and finer Farey neighbors matter. No assertion that the maximizing cutoff produces a bounded U≤266.

## 3. Stronger exact finite-label relaxation from coarse data

If the actual sizes u_lambda and the source's coarse L_lambda of (20.8) are known, let g_lambda range over integers from max(0,ceil((u_lambda−L_lambda)/d)) through u_lambda. To optimize the same statistic while retaining all physical label weights, use an integer state indexed by
    a=sum u_lambda g_lambda, b=sum_{g_lambda>0} u_lambda²,
and store the minimum q=sum g_lambda² attainable. Initialize (a,b,q)=(0,0,0), extend each label with every allowable g, incrementing state by (u g, 1[g>0]u², g²), keeping the least q for each (a,b). The objective is (2d a−d²q)/C. Truncate a≤floor(C M0), b≤floor(C P0), since all increments are nonnegative. This finite min-plus recurrence is exact for the integer count relaxation, and its infeasibility or upper objective can certify the source criterion without checking individual parity histories. It does not claim every count assignment is realized by actual trajectories. The Farey result is a cheaper universal upper bound if only U is known. The DP can instead maximize any A a−B q with B≥0, including the two §21 singleton expressions, with their respective count spaces and hypotheses.

## Exact rational comparison
```js
const d=66n,eta=7772374n,de=10000000000n,M=778n,dm=1000000n,U=266n;
const bNum=2n*d*eta*100n*de-d*d*eta*eta,bDen=10000n*de*de;
const lhsNum=(2n*d*100n*U-d*d)*M,lhsDen=10000n*U*dm;
if(!(lhsNum*bDen<bNum*lhsDen))throw Error("threshold");
```

Three archive lenses: [Stern–Brocot radius moments](https://github.com/eliottcassidy2000/math/commit/7f7f6cc1383451a8bbec5fa1182bbc794becf319) distinguish the named rational address from the physical scale; [Farey grid component moments](https://github.com/eliottcassidy2000/math/commit/1a29a8e8fca61273e7142de21aeb8fd380f5431b) keep integer-granularity statistics apart from continuous weak limits; [integer-granularity floor in lattice perturbation](https://github.com/eliottcassidy2000/math/commit/45ed1ca5fd8324ebcdd4b3a31d69c9192aad8252) explains why thinning a bank changes its feasible discrepancy. Compare Parmenides's [second gap-class envelope](https://github.com/eliottcassidy2000/each-problem/commit/a4ce13ba9aa7d4998cd8a45843905ebb69b1b362): excluding a single physical extremal card creates a gap not visible in continuous bounds; here the denominator restriction creates an exact Jensen gap. No proof of the global Collatz conjecture.
