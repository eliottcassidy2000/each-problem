# S108d: the false grand formula is a strict upper bound at every order n≥8

Actual S108d [452-line script and 329-line output](https://github.com/eliottcassidy2000/math/commit/9d36d794433c3992b96ba85c7e2568aec5f8f723) seeks a bijective proof of D_n(2)=n!+2Σ_j(n−2j)^j(n−2j)!. It is false, but all its errors have a fixed sign, and equality has a sharp exact classification by shell. This is an all-height correction, not merely the known n=8 counterexample.

Let S(m,j)=Σ_c2^c binom(m,c)binom(j−1,c−1) be the numerator in the [corrected even-block shell law](https://github.com/eliottcassidy2000/each-problem/commit/ae6868410dc1242a6821f74f08ea0e8d4a3d076a) for m=n−2j>0. Its ordinary coefficient series is
    Σ_(j≥0) S(m,j)x^j = ((1+x)/(1−x))^m
where S(m,0)=1. Interpret S(m,j), j>0, as the number of allocations of j indistinguishable units to m named boxes, with one binary mark on every nonempty box. For an allocation of occupancies x_1,...,x_m with c nonempty boxes, this read gives weight 2^c.

The false numerator 2m^j counts instead j individually named units assigned to m boxes, with one global binary mark. For the same occupancy vector its weight is 2 j!/∏x_i!. Among all positive occupancies with c terms summing to j, the denominator ∏x_i! is maximized by the concentrated profile (j−c+1,1,...,1): moving one unit from a smaller part≥2 to a largest part strictly increases the product. Hence
    j!/∏x_i! ≥ (j)_(c−1) ≥ 2^(c−1).
The last inequality holds since the smallest factor is j−c+2≥2. For c=1 equality always; for c≥2 equality occurs only j=c=2 (in all other cases either j≥3 gives at least one factor>2). Thus there is a literal occupancy-preserving injection from the marked weak compositions into globally marked words: in each occupancy fiber order marked allocations lexicographically and map them into the first 2^c word/mark pairs in that fiber. There is no inverse unless the occupancy fiber has the same size.

Consequently S(m,j)≤2m^j for every m,j≥1, with equality iff m=1 or j≤2. For m≥2,j≥3 the allocation (j−1,1,0,...,0) already gives strict loss. Therefore for every tournament order n,
    V_true(n) = Σ_j S(n−2j,j)/(n)_(2j)
      ≤ Σ_j 2(n−2j)^j/(n)_(2j) = V_false(n),
with equality exactly for n≤7 (use j=3, m=n−6≥2 at n≥8). In particular spectral errors cannot cancel in the total variance even when the original request is weakened from a shellwise to a total identity.

At j=3 the gap is explicitly
    2m^3−S(m,3)=(2/3)m(m²−1).
Hence every n≥8 has a strictly positive total normalized error at least (2/3)(n−6)[(n−6)²−1]/(n)_6, attaining the previously derived leading asymptotic 2/(3n³) (higher shells are O(n^−4)). At n=8 the gap in the unnormalized D count is exactly 8 because m=2 and the remaining factorial is 2. This explains why the first five low orders made the false identity look plausible. The precise missing register is orbit multiplicity inside each occupancy profile, not merely a choice of free spectator count.

Exact integer replay for 900 pairs 1≤m,j≤30 verifies the bound and equality classification; across the first 100 orders the total normalized difference is zero through seven and positive at every later order by summing multiplied integer numerators. No Monte Carlo or deterministic Hamilton-maximizer claim.
