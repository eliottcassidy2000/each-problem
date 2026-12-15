# Sixteen-fold bound for dominant donor support

**Proved, for a bounded background:** let all unmarked inputs be in [0,M]. A sufficient H/M at depth 16j, j≥1, is 84(38^j−1)/37. The exponential base per fold is 38^(1/16) < 1.256. This improves the [four-fold bound](https://github.com/eliottcassidy2000/each-problem/commit/a1bf903f5ae6d4c5fcab950ed893d1fcc56d6c74). It is not a claim that prime gaps satisfy this separation.

## A general dyadic block rule

At a depth divisible by a power of two m, the hot positions are spaced at least m apart. All hot values have the form H−t with t∈[0,T], and all cold values lie in [0,C]. Any local cone of depth less than m sees at most one starting hot position. With a single such position the calculations are precisely those for one donor initially H−t on a C-bounded background.

At full block depth m, the only genuinely two-donor cone has them at its endpoints. The two arms independently pay their edge drivers from the fixed interior. Their final driver is **the same scalar**, so cancels at the apex. The remaining m−2 corresponding edge-driver differences are each in [−C,C]. Thus the two-donor cold output is at most T+(m−2)C. This holds throughout a ray once each one-donor arm is affine.

## Local eight-fold profile, starting with a single donor

Normalize the initial cap to M. After four folds the hot positions are at separation four and owe at most 4M. The interior three cold heights (a,b,c) obey **a,c≤M and b≤2M** by the explicit five-input formula in the preceding proof. All cold positions outside this collar are ≤M. Four more folds use the safe bound H≥12M for all directions and tolls.

At depth eight, **away from the one central collision**, a cone in that second four-fold block sees at most one donor. Its cold value is at most 2×2M=4M. In the central collision the extra signed charge is a−c+|a−b|−|b−c|, hence at most 2M in absolute value, not 4M. The two incoming tolls differ by at most 4M. Thus the whole depth-eight cold cap is **6M, with the excess over 4M confined to the center**. The stage-eight hot toll bound is 12M.

## Local sixteen-fold profile, starting with a single donor

Two eight-fold rounds certify the entire affine calculation as soon as H≥(12+12·6)M=84M. Away from the center, a cone in the second block sees at most one donor, so its cold output is at most 6·6M=36M. For the center, the interior word at depth eight has length seven, entries at most 4M except possibly the center at 6M. The first three drivers on each side are at most 4M: their length-at-most-three cones miss that exceptional center. The next three are at most 6M, and the last driver cancels. Thus the signed difference of edge tolls is at most 3·4M+3·6M=30M. The two depth-eight starting tolls differ by at most 8M, since at the two extreme positions those tolls are ordinary single boundary sums in the original M-bounded flank. The center is consequently at most **38M**.

## Iterate the sixteen-fold block

Apply the general rule to m=16 with the local bounds just proved. We can use T'=T+84C and C'=max(38C,T+14C). From T=0,C=M the closed-form majorants are C_j=38^j M and T_j=84(38^j−1)M/37: indeed T_j/C_j<84/37, so T_j+14C_j<38C_j. The first three sufficient multipliers are 84, 3276 and 124572. Depths between multiples can be certified by using the next threshold. At all depths, the hot indicator remains the Rule 90 single-pulse coefficient of H.

Atlas: [Pascal support versus cold-collar reset](https://github.com/eliottcassidy2000/abstract-structures/blob/39ed0d40d79b10cee2405a329c36f907ed717075/abstract-concepts/pascal-support-versus-cold-collar-reset.md). The preserved mark here is *where* a large cold value can occur; a uniform cap alone loses the first three driver bounds.

### Smaller finite multipliers from the actual extreme toll

[Ramanujan's eight-fold observation](https://github.com/eliottcassidy2000/math/commit/ce5daec5895b39e984e21330608f54d94c4b947b) distinguishes the threshold needed for all intermediate signs from the toll carried at the end of an aligned block. At eight folds, each surviving hot position is an extreme, so its debt is at most 8M, not 12M. The same sixteen-fold proof therefore uses H≥(8+12·6)M=80M locally. After sixteen folds, all remaining hot positions are again extremes and carry at most T+16C, not T+84C. The cold bound remains unchanged. Thus in block j starting at depth 16(j−1), suffice with `H/M ≥ 80·38^(j−1) + 16(38^(j−1)−1)/37`. This gives 80, 3056, 116144 at the first three block endpoints, with the same exponential rate. The distinction rests on the unique boundary route of each surviving donor, not on the intermediate toll always being ≤16C.
