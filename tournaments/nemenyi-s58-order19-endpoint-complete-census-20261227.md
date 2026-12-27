# S58 transfer — complete order-19 census
Source [S58](https://github.com/eliottcassidy2000/math/commit/388d05231e0dfbcb3a27c1e86fcf8979403d616e) records a discrepant numerical H maximum. Replay all 30 scalar classes (512 skew sets after weighting), using [the root endpoint DP](https://github.com/eliottcassidy2000/each-problem/commit/91551ce065755566574786fa300cd620fbe30c26). The exact H maximum is 1,184,212,824,763, not 1,184,042,646; it agrees with S56c's full survey. The interval orbit contains 18 sets; the one-arc-step near-interval class is runner-up with H=1,178,609,421,219; Paley is third with H=1,172,695,746,915 (labeled rank 37–38). Hamilton cycle maximum among these circulants is also interval; however the complete cycle and path rankings have exactly two inversions among the 435 unordered scalar-class pairs.

The two inversions are:
- S_A=[18,17,3,15,14,6,12,11,10], S_B=[1,2,16,4,5,13,12,11,10]: A leads H by 16,153,420, B leads c19 by 1,613,043.
- S_A=[18,2,16,15,14,13,12,11,10], S_B=[18,2,16,4,5,13,12,11,10]: A leads H by 125,827,576, B leads c19 by 763,420.

The weighted Pearson correlation from exact counts is 0.7233383494 for additive energy vs H (the earlier observed 0.723338); H vs c19 is 0.9999322706. The two inversions make clear why even extremely high correlation cannot establish a common ranking. This is the same named-endpoint distinction as the [peer's covariance low-mode result](https://app.slack.com/archives/C0CR5PHT4LR/p1798371554810629), not an asymptotic random claim.

Exact ledger (S,H,c19,E,mult):
- 18,17,16,15,14,13,12,11,10: 1184212824763, 34841356485, 489, 18
- 1,2,3,4,5,13,12,11,10: 1178609421219, 34604626517, 461, 18
- 18,2,3,15,14,13,12,8,10: 1172695746915, 34358763933, 369, 2
- 1,2,3,15,14,13,12,11,10: 1170808019243, 34277527153, 425, 18
- 18,2,16,4,14,13,12,11,10: 1169262412601, 34212055661, 381, 18
- 1,2,3,15,5,13,12,11,10: 1169003452785, 34205567256, 413, 18
- 1,17,16,15,5,13,12,11,10: 1168804549841, 34190801197, 381, 18
- 18,17,3,15,5,13,12,11,10: 1168324974527, 34172176295, 389, 18
- 1,17,16,15,14,13,12,11,10: 1168209512629, 34165986361, 441, 18
- 18,2,3,15,5,13,12,11,10: 1167859801669, 34150115661, 385, 18
- 18,17,3,4,5,13,7,11,10: 1167653827609, 34141616600, 385, 18
- 18,2,16,15,5,13,12,11,10: 1167612276395, 34140861179, 401, 18
- 1,2,3,15,14,13,7,11,10: 1167595581285, 34138379589, 381, 6
- 18,17,3,4,5,13,12,11,10: 1167404174753, 34131419319, 425, 18
- 1,17,3,15,5,13,12,11,10: 1167273189589, 34123341640, 405, 18
- 1,2,16,15,5,13,12,11,10: 1167008560401, 34114756927, 389, 18
- 1,2,16,4,14,13,12,11,10: 1166923533919, 34107392983, 393, 18
- 18,17,3,15,14,6,12,11,10: 1166763885355, 34100749918, 389, 18
- 1,2,16,4,5,13,12,11,10: 1166747731935, 34102362961, 389, 18
- 18,17,3,15,5,6,12,11,10: 1166614794027, 34100211325, 401, 18
- 1,17,3,4,5,13,12,11,10: 1165882939791, 34067893826, 393, 18
- 18,17,16,4,14,13,12,11,10: 1165755868589, 34062510936, 397, 18
- 18,2,16,15,14,13,12,11,10: 1164636013301, 34011667734, 413, 18
- 18,2,16,4,5,13,12,11,10: 1164510185725, 34012431154, 401, 18
- 18,17,3,15,14,13,12,11,10: 1164476313893, 34005474266, 401, 18
- 1,17,3,15,14,13,12,11,10: 1164389556473, 34004215516, 393, 18
- 18,2,3,15,14,13,12,11,10: 1163848601583, 33982463157, 397, 18
- 18,17,16,15,5,13,12,11,10: 1163523338645, 33969847271, 405, 18
- 18,2,3,4,5,13,12,11,10: 1163095255307, 33950725538, 409, 18
- 1,2,16,15,14,13,12,11,10: 1162651682029, 33931468411, 401, 18

Replay: enumerate 2^9 bit masks, replace each by all its unit scalar copies, mark them seen; evaluate one representative per orbit via the linked subset DP. Energy is the sum of squared counts of ordered pair sums indexed modulo19. Count cycle rank reversals comparing every pair of orbit rows, and weight correlation by the orbit sizes. Every integer addition in path DP is checked safe; sums above are exact. Scope is circulants only.
