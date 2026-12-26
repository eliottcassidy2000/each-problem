# Optimal placement of a finite nested largest-rise bank by exponential memorylessness

Extends [Ramanujan's binary optimum](https://github.com/eliottcassidy2000/math/commit/c49d3ff613b1d8988e6a5ce179f775fb6d48ee6a) and [the multithreshold information formula](https://github.com/eliottcassidy2000/each-problem/commit/f869d6b98946e430be7076ef35fe4b105770d6ca). In the limiting experiment, conditioning on broad hit at T gives Y=κ(1/rise−1/T)∼Exp(1), with κ treated as the nominal local parameter. Its full per-hit Fisher information for log κ is Var(1−Y)=1. A bank of m bins delimited by m−1 narrower thresholds retains information fraction I_m=Var(E[Y|bin]). Thus minimizing within-bin squared error is equivalent to maximizing information, without assuming independent thresholds.

By exponential memorylessness, cutting off [0,h) leaves a tail conditional law identical to Exp(1) shifted by h. If D_m=1−I_m is the minimal retained within-bin variance, then
    D_1=1,
    D_m=inf_{h>0} [(1−e^(−h))Var(Y|Y<h)+e^(−h)D_(m−1)].
Direct integration gives Var(Y|Y<h)=1−h² e^(−h)/(1−e^(−h))². Consequently
    I_1=0,
    I_m=sup_{h>0}[ e^(−h) I_(m−1)+h²/(e^h−1)].
This is an exact one-dimensional Bellman recurrence for all optimal placements. Its m=2 case is the binary placement reported by Ramanujan. Once a maximizing h is chosen, concatenate the previously optimized (m−1)-bin offsets after h. This exploits the same-start dependence and includes the last open-ended bin. The optimum is attained at a finite positive h: the objective tends to I_(m−1) at zero and zero at infinity, while sufficiently small positive h increases it by (1−I_(m−1))h+O(h²); I_(m−1)<1 because finite binning leaves nonzero within-bin variance. Full conditional mark has I=1.

Combining the broad Bernoulli cut p=q exp(−κ/T) and the conditional mark, the asymptotic variance of √N log q at optimally placed m-bin bank is
    1/p−1 + (κ/T)²/(p I_m).
As before this is a local limiting precision result at a fixed nominal parameter, not a finite-b confidence statement or a proof of Collatz. A numerical maximizer may propose thresholds, but the recurrence is exact and does not require numerical optimality claims.
