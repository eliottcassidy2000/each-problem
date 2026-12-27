# The bounded high-alpha remainder has a full dyadic cluster interval

This extends the [logarithmic correction](https://github.com/eliottcassidy2000/each-problem/commit/ed7e596e6540f95236b2b41a753ead35ffcaee1f) for the scalar dyadic cover amplitude (M_alpha), and complements the [small-alpha phase law](https://github.com/eliottcassidy2000/each-problem/commit/9ea6e8b6056617c306654bcbcb67fad78254e654). It does not establish a signed mean or a fixed-length asymptotic for progression-free maxima.

Write L=ln 2, ε=1−α, h₀=4Lε and

    R(ε) = [M_(1−ε) − 1 − 2Lε + 2Lε² ln(1/ε)] / ε²,
    K = 3L² + 2L(ln(4L)+L−1).

For 1<u<2 nondyadic, let H(u) be the entropy of the nonzero binary place values of u after normalization by u. Along ε_j=u·2^(−j)/(4L),

    R(ε_j) → K − 2L H(u).

The full cluster set is the closed interval [K−4L²,K]. Thus even after subtracting the sharp logarithm one cannot replace the O(ε²) remainder by a constant coefficient.

## Uniform expansion

Use t=2−h with h small. The full bank 1,1/2,1/4,… has mass 2 and logarithmic moment 2L. In the terminating convention for t at a dyadic, its missing digits are the nonterminating convention for h. Let H₋(h) be their normalized entropy, invariant under dyadic scaling. The usual decreasing-weights rank argument gives 0≤H₋≤2L. For the exact binary cost C_α(t), expand the normalized included probabilities. Their entropy is

    2L − (h/2) ln(1/h) + (h/2)(L−1−H₋(h)) + O(h² ln(1/h)).

Their second log moment tends to 6L² uniformly as h→0, since the omitted probability weights have vanishing second log moment (split into a fixed initial segment and a summable tail). The third-order Taylor bound is uniform, using the geometric domination of the normalized weights to sum p^(3/4)|ln p|³. Consequently, uniformly for h=O(ε),

    C_(1−ε)(2−h)/(2−h)^(1−ε)
      = 1+2Lε − εh ln(1/h)/2 + εh(L−1−H₋(h))/2
        + 3L² ε² + o(ε²).

At h=0 use continuous extension for the terms with factor h.

## Upper estimate

The earlier logarithmic correction supplies a lower bound on M and shows by entropy away from t=2 that any maximizing sequence has h=o(1). The cap U_α(t)≤2^α then forces h≥h₀−O(ε² ln(1/ε)). The binary bound and uniform entropy deficit (h/2)ln(1/h)−O(h) first force h=O(ε): that deficit is increasing near zero after fixing the O(h) constant, and substituting, for example, h=2h₀ would exceed the permitted deficit. Substituting h=O(ε) back into the binary bound forces h≤h₀+O(ε/ln(1/ε)). Thus h/h₀→1. The negative logarithmic term at such h is at most its value at h₀ plus o(ε²), by the lower bound on h. On the fixed-phase sequence, 2^j h→u, so H₋(h)→H(u). This continuity at nondyadic u follows by stabilizing every finite initial digit block and controlling the remaining logarithmic moment by a geometric tail. For the phase-uniform upper bound simply use H₋≥0.

## Lower estimate: overshooting covers are included

Take the test point t=2−h₀. Carry any cover to distinct dyadic denominations, which cannot increase its cost. A total at least 2 has cost at least 2^α and gives a ratio 1+2Lε+O(ε²), higher than required. Otherwise put h'=2−(total), with 0<h'≤h₀. Apply the displayed expansion at h' and multiply by ((2−h')/(2−h₀))^α. The bounds on H₋ and monotonicity of h ln(1/h) give the required general lower bound with K−4L². To get the phase-specific bound, if h₀−h'≥ε^(3/2), the denominator change gives a gain ≫ε², which more than compensates for all bounded remainder terms. Otherwise 2^j h'→u, and replacing h' by h₀ in the expansion changes the logarithmic term by o(ε²) and the entropy coefficient by o(ε²). Taking the infimum therefore gives the matching bound on the fixed-phase sequence. No assumption that the exact binary cover minimizes cost is needed.

## Cluster interval

The entropy H(u), using terminating binary digits for dyadic u, is continuous at nondyadics and right-continuous everywhere on [1,2). Its only jumps are downward: at a dyadic the left limit replaces its last nonzero bit weight by the entire equal-mass smaller tail, which has larger entropy. As u↓1 the entropy tends to zero, and as u↑2 it tends to 2L. Every intermediate level therefore lies in the closure of the nondyadic entropy values: an upward crossing cannot jump over a level, and either one-sided value at a dyadic is the limit of nondyadic values. Choose fixed phases approaching the desired entropy and diagonalize along their respective ε_j sequences. The phase-uniform bounds prove that no other limits occur.

## Three archive comparisons

- [Anchored-Schur reflection peels](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18813-L18819): exact symmetry at one peel is not enough to align all later peels. Here the stopping criterion keeps the residual scale, rather than replacing all dyadic phases by one.
- [The seven-point cyclotomic gap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35571-L35580): the cardinality sectors in a finite observer must be retained before minimizing. The analogous retained coordinate here is continuous modulo dyadic rescaling, not one of a fixed number of sectors.
- [Good-cut interval-cover gas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60351-L60363): connected covers can be regrouped without enumerating all tilings. Here carrying groups all repeated denominations but leaves possible overshoot, checked separately.
