# Exact maximum deepest-color density at the minimal dyadic modulus

Fix an odd m divisible by 3, and an integer d≥1. Among periodic variable-clock Collatz colorings with period dividing M=2^(d−1)m, the maximum density of seeds at macro depth at least d is
```
  (1/M) sum_O floor((|O|−1)/d),
```
where O ranges over the multiplication-by-2 orbits on multiples of 3 modulo m, including the zero orbit. If m is prime to 3 the maximum is zero. The target is maximal density over all finite state trees, not over colorings required to realize one specified tree.

This sharpens the [general upper tail](https://app.slack.com/archives/C0CR5PHT4LR/p1798275603745769) when the dyadic guard is exactly minimal. It uses the same disjoint strips as the [odd-modulus obstruction](https://github.com/eliottcassidy2000/each-problem/commit/68d902f5f474f7b8049d4db926ed42ca60850194), but counts **all** deepest residues, not just one representative per named leaf.

## Upper bound

The periodic classification gives one fixed root on all 3-units. Before the last transition to the root, the literal orbit cannot take an odd step. Thus depth at most d is possible, and each depth-d seed is in the dyadic-zero lane. An occupied residue in this lane contains a representative of valuation exactly d−1. Its first d−1 clocks therefore have to be one. By lifting each occupied deepest odd phase to very high valuation, its d transient positions all lie in the same dyadic-zero lane. Within one odd doubling orbit they reserve d distinct odd slots per deepest residue: at different distances from the seed the depths differ; at equal distances halving of the odd residue is injective. Each orbit also contains a root slot on the same lane (take a lift high enough to reach the root by even steps). There are hence at most floor((|O|−1)/d) deepest phases in each orbit. Each feasible deepest phase contributes exactly one residue modulo M.

## Matching construction

For each orbit of size l, write its phases as 0,1,…,l−1 with halving decreasing the phase cyclically. Set phase 0 and all final unused phases to the root. Pack floor((l−1)/d) complete blocks of d consecutive phases in the remaining slots. In each block color its j-th phase by a fresh depth-j state, 1≤j≤d, only when v2(n)≥j−1; otherwise use the root. (Using distinct states per block is convenient since they can have different durations.) For j≥2 the clock is one and the parent is the previous state in the block. For j=1, use the clock equal to the phase index relative to 0: if all steps are even it reaches phase 0, otherwise it enters the 3-units. Put all 3-units at the root. Give the root a clock equal to the lcm of the orbit lengths. During that clock either an odd step exits permanently to the 3-units, or the odd phase returns to itself while its valuation only falls, so a rejected guard cannot become accepted. This is a genuine M-periodic coloring with one deepest residue per packed block, attaining the sum.

Thus for d=1 it reduces to the exact transient-density formula; for d>1 there is an orbit-by-orbit floor rather than just a divisibility penalty. It concerns literal macro checkpoints, not convergence of ordinary integer Collatz.
