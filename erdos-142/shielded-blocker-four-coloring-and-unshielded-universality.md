# A four-color bound for common deletion covers in a shield

The [irregular return bank](https://github.com/eliottcassidy2000/each-problem/commit/cc32d307ce3cfe4a97f1891b88b38b875bfb6bbf) pays a sum of individual deletion covers. The union graph for a selected pool inside one physical shield has a universal alternative: it is four-colorable. In contrast, if one merely requires that jointly inserting the candidates creates no progression with two new sites and one old site, the union blocker graph can be arbitrary.

## Four colors, given the shield

Translate the center to 0, take a candidate interval J=[−r,r] with r>0, and put the exterior owner set B outside [−3r,3r]=2J−J. For any S⊂J, draw an edge between two distinct owners when they complete a three-term progression with some member of S. For an owner z assign distance d=|z| and band
```
j(z) = floor(log₂((d−r)/(2r))).
```
The bands start at j=0. Its color is j(z) mod 4 on the left and (j(z)+2) mod 4 on the right.

For a same-shore edge, let d be the nearer and f the farther owner's distance. The marked site must be the other endpoint, so |f−2d|≤r. Thus 2(d−r)≤f−r≤2(d−r)+2r. If d's band is j, the farther band is j+1 or j+2: the lower bound doubles its band, and the upper bound is strictly below the start of j+3. The two colors are distinct. For an opposite-shore edge the candidate must be the midpoint; the distances differ by at most 2r. Their bands therefore differ by at most one, since skipping a band costs at least 4r. The two-shore offset 2 modulo 4 again forces different colors.

Consequently a common vertex cover costs at most **three quarters of the active owner weight**, for any nonnegative weights (exclude isolated vertices before taking the total). Keep a heaviest color class and delete the other three. In the unweighted case τ≤min(e,⌊3W/4⌋), where W is the number of active owners and e the number of distinct edges. The graph need not be bipartite: for J=[−2,2], B={−11,7,13}, S={−2,1}, all three pairs of B are blocked and both sets are AP-free. The four-color upper bound is not asserted sharp.

For an actual near-extremizer A⊂[0,N) of deficit Δ, remove A∩I where 2J−J⊂I, and use S⊂J AP-free. The shield rules out any AP with two sites in S and one surviving exterior site. Hence
```
|S| − min(e,⌊3W/4⌋) ≤ |A∩I|+Δ.
```
This retains sharing among different shifts rather than summing their separate cover numbers. It helps only when the same exterior owners recur; no estimate guaranteeing that recurrence at the needed density is proved.

## Why the no-mixed-AP property alone does not suffice

Given any simple finite graph on ordered vertices 1,…,n, choose an integer base L≥10 and M=L^n. Put d_i=L^(n−i), b_i=M−d_i, and for each prescribed edge i<j put s_ij=M+d_i−2d_j. The b_i are old sites, all s_ij lie to their right, and the edge i,j is literally completed by s_ij=2b_j−b_i. Both sets are AP-free, there are no other blocker edges, and no AP contains two new sites and one old site.

To check, subtract M and read the bounded signed coefficients in powers of L. Equality of two expressions forces coefficientwise equality, by successively reducing modulo L; every coefficient of a relevant difference has magnitude <L. The old vectors are −e_i. The candidate vectors e_i−2e_j are distinct and 3-AP-free: to achieve coefficient +2 at the middle candidate's positive coordinate in the sum of two endpoints, both endpoint positive coordinates must coincide with it; the negative coordinates must then coincide too. For an old site with coefficient vector −e_k to equal 2(e_i−2e_j)−(e_u−2e_v), the coefficient at i would have to be negative, but it is at least +1. Thus two candidates never form an AP with one old endpoint; they cannot have an old midpoint since they are all to its right. A right-hand candidate can only complete two old sites by the formula 2b_j−b_i, so uniqueness of signed coefficient vectors proves the asserted graph. Translating and enclosing gives finite subintervals of [0,N); this is a sparse construction, not a near-extremizer obstruction.

Three archive lenses: [fat holes versus thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) motivate keeping the physical width; [star span versus Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) distinguishes literal owner sharing from a reduced observer; and the [primorial ladder](https://github.com/eliottcassidy2000/math/blob/139dcce7137afe7f08a744ede7d9f16fdb3845a6/05-knowledge/results/primorial_limit_s90cf.out) provides an unrelated scale-index comparison. The proof itself uses dyadic physical bands, not modular coverage. Neither signed mean nor the fixed-length equivalent follows.
