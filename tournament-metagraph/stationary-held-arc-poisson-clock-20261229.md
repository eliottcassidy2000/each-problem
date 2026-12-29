# The stationary held-arc clock on the tournament metagraph

Let D=binom(n,2), p=2^{-(n−2)}, and start the marked quotient M and simple-neighbor walk S from their own stationary laws. The [rare twin and one-step comparison](https://github.com/eliottcassidy2000/each-problem/commit/7df0098f9c52f1d5ea8f854d1b1d4aafa4439fb0) gives an exceptional set of stationary labeled mass O(n⁸2^(-2n)). Outside it, either the two kernels agree or there is a unique twin pair and the simple kernel is the marked kernel conditional on not flipping that pair's internal arc.

For any fixed λ≥0, take t=floor(λ/p). Then the number of marked self-loops in those t updates tends to Poisson(λ), and the total variation distance between the two joint stationary path laws tends to 1−exp(−λ). This is a path law, not a separation statement about one-time marginals or worst-start mixing.

## One-block rare-event law

For a named pair A, the twin condition is n−2 independent binary constraints on labeled arcs. A twin hold occurs exactly when they hold and the chosen flip is the internal arc. Summing over all pairs gives per-step probability p; the event specifies a unique chosen arc even if several twins coexist.

For two different named pairs A,B, their two constraint banks have joint rank at least 2(n−2)−1. If the pairs are disjoint, the only possible dependency is between the two systems on the cross 2×2 square (one relation). Outside the square each constraint has a private arc. If the pairs share a vertex, the two equalities to each external vertex are independent and the two equalities on internal arcs of the resulting triple are independent. Conditioning on any realized intervening flip addresses only translates the equations and cannot increase the maximal probability of a fiber. After summing over choices of different internal arcs, the two-time contribution is at most 2p².

For the same pair, after its hold, its n−2 discrepancy bits start at zero and each is toggled with probability 2/D per update. After s intermediate updates the return probability is
```
R_s = 2^{-(n−2)} Σ_{k=0}^{n−2} binom(n−2,k)(1−4k/D)^s.
```
For large n all summands are nonnegative; summing the centered geometric series gives Σ_{s≥0}(R_s−p)=(D/4) E[1/K; K>0]=O(D/n), K~Bin(n−2,1/2). The named-pair contribution at lag s+1, summed over the D choices, is pR_s/D. Therefore a stationary block of B steps has probability Bp(1−O(1/n+Bp)) of containing a twin hold, by the first two Bonferroni terms, and probability O(Bp/n+B²p²) of containing two or more.

## Independent blocks and path TV

Choose B=floor(p^(-1/2)) and discard separator gaps of length ceil(Dn). To see that the retained blocks may be coupled independently, a labeled cube point after u steps is within O(sqrt(D)e^(-2u/D)) of the uniform measure on its current parity sheet, for u≥Dn: use Parseval away from grades 0,D, the eigenvalues 1−2k/D, and the binomial sum bound. Every tournament isomorphism class has equally many labelings in both sheets because any fixed transposition swaps sheets, so projection gives a uniform worst-start total variation bound to the marked stationary law. In particular the O(p^(-1/2)) blocks pick up o(1) error. The expected holds omitted in the gaps (and in a final partial block) are o(1). The expected number of blocks with multiple holds is o(1). Bernoulli rare-block counts thus converge to Poisson(λ). The probability of seeing a non-twin holding loop is o(1), by the exceptional set bound and stationarity over t=O(p^-1).

Simple trajectories never hold, so the probability of any marked hold gives the lower bound for path TV. For the upper bound, couple initial stationaries with their o(1) discrepancy. At an ordinary common state, use the identical next step; at a unique-twin common state, whenever the marked walk does not hold, use its destination also for S. On a marked hold choose a fresh S neighbor. This constructs the correct simple marginal because its conditional next-state law equals the marked non-hold distribution. Until the first marked hold or visit to the exceptional set no divergence is possible. The exceptional stationary visit bound is o(1) over this horizon, giving the matching upper bound.

The [marked cutoff](https://github.com/eliottcassidy2000/each-problem/commit/0ebaf0b9a4c77e6e20e33c5bfbd4e99255d8491e) concerns polynomial mixing time. The two walks separate here only as *trajectories* on an exponential clock.
