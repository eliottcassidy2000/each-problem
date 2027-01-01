# Sharp crossover for the truncated first moment at a slope hit

Use [the physical joining setup](https://github.com/eliottcassidy2000/each-problem/commit/656adc09ca85e6065aa052dac3d4897709370f68) for shortcut Collatz, with Haar y in Z₂ and x=3^d y, d>=1. Write D_n=d+K_x(n)-K_y(n), where K counts odd departures, and R the first time D=0. Let U and V follow the x and y bits respectively from real formal start zero. At R the actual translation is the integer U_R-V_R. Put Z=|U_R-V_R|.

**Theorem.** Uniformly for all d>=1 and X sufficiently large, with L=log X,

    E min(Z,X)  ≍  L min(d,L).

Equivalently as epsilon decreases to 0, uniformly in d,

    E Z^(1-epsilon)  ≍  epsilon^(-1) min(d,epsilon^(-1)).

In particular the endpoint has an infinite first moment for every d>=1 but all subunit positive moments are bounded uniformly in d at fixed order. This refines the two opposite size biases of the first-moment obstruction. It is a statement about offset at the first slope hit, not about the final merger, still less about all positive trajectories.

## Occupation and changes of law

Each marginal next bit e is fair conditional on the joint history before it, and its multiplier is A=3^e/2. As in the [slope proof](https://github.com/eliottcassidy2000/each-problem/commit/1fd4105bbe4c670722ba65b08c84dd319fd8e86b), agreement or disagreement is predictable, and the fair mismatch chain until R is simple symmetric walk killed at zero. The expected number of physical pre-step positions at level j>=1 lies between

    2 min(d,j)   and   2 min(d,j)(5+v₂(j)).

Indeed the first is the jump-chain Green function and the second charges the mean hold until the next mismatch. These are full visits, not just distinct levels.

For either stream, tilting future bits by A^s/rho_s, rho_s=(1+3^s)/2^(1+s), gives that stream conditional odd probability 3^s/(1+3^s). For stopped products the identity follows by summing over the disjoint finite hitting cylinders, **not** by assuming uniform integrability. Under s=1 the selected odd probability is 3/4. Holding remains finite: at nonzero level j, matching m steps fixes at least max(0,m-v₂(3^j-1)) initial bits of the selected stream. Indeed the current difference must vanish mod 2^m, a linear congruence in that endpoint, and its initial bits correspond bijectively to parity letters. This probability is bounded by (3/4) to that power. Hence the conditional expected holding cost is O(1+v₂(j)) also under this tilt.

Tilting x by A biases mismatches away from zero; its hitting probability from j is 3^(-j). Tilting y biases them toward zero. Under the latter law, expected physical hitting time from j is <=C j uniformly in the offset: jump visits to level i are bounded by 2 times the probability of reaching it (after a visit a downward step followed by never returning has probability at least 1/2). Above j the reaching probability is at most 3^(j-i). Sum the holding bound using sum_{i<=j} v₂(i)<=j and the geometric upper tail. The biased walk probabilities follow from the ordinary two-boundary gambler's ruin calculation and passage to the limit.

## Lower bound by keeping only recent additions

At each n<R a formal stream adds e_n/2, subsequently multiplied by all its multipliers at n+1,...,R-1. For U_R, conditioning after the addition and using the outward tilt bounds its expected contribution by 3^(1-j)/2 given pre-step level j. Thus E U_R is bounded by an absolute constant by occupation.

In V_R keep only additions with R-n-1<=m. Their sum is at most (3/2)^(m+1)-1 on every path. At a pre-step position of level j<=m/(2C)-1, the next y-bit is odd with probability 1/2, adds 1/2, and the expected future multiplier product **with that lag restriction** equals the inward-tilted probability of hitting within m steps. This is at least 1/2 by the hitting-time bound and Markov. Tonelli now gives expected retained mass at least

    (1/8) sum_{1<=j<=m/(2C)-1} 2 min(d,j)  ≫  m min(d,m).

Choose m=floor(log_(3/2) X)-1. Subtracting E U_R costs only O(1), proving the clipped lower bound.

## Upper bound and fractional crossover

Put s=1-epsilon. Uniformly for small epsilon>0 we have 1-rho_s ≍ epsilon by differentiation at 1. Subadditivity lets us charge each powered addition separately. Conditional on the history just after insertion, its future product raised to s and stopped at R has expectation at most rho_s^(j-1), since at least j-1 more steps are needed and the tilted hitting probabilities sum to at most one. For both streams together this gives

    E Z^s <= C' sum_{j>=1} min(d,j)(5+v₂(j)) rho_s^(j-1)
           ≪ min(d/epsilon,1/epsilon²).

For the last estimate use partial sums of 5+v₂(j) bounded by 6j and of j(5+v₂(j)) by 6j², then geometric summation by parts. Finally min(Z,X)<=X^epsilon Z^(1-epsilon); set epsilon=1/log X to obtain the upper clipped bound. Conversely set X=exp(1/epsilon) in the clipped lower bound to obtain the matching fractional lower bound.

The weighting distinction is analogous to [the physical repeated-visit step in the arrival-profile proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L779-L817): one must charge all visits to the same state, with the actual continuation weights. The measures and stopping rules are different.
