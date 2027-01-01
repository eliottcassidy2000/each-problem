# Transfer 2276: geometric saturation of marked one-large coimage walls, exact minimum outsider budget, and an all-dimension additive/character split

Source [codex June19 S19, HYP-2626/T874](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54294-L54299), actual [prime-mask transfer script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_prime_mask_coimage_transfer_codex_s19.py), [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc14-prime-mask-coimage-transfer-codex-s19.md), companion [height-2 enumeration](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_height2_coimage_wall_classes_codex_s18.py) and [coimage code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_support6_coimage_fiber_codex_s14.py) read. S19 observed a prime-7 jump and a repeated-residue remainder at k=10. We identify the exact geometric reason: the height-two wall bank already exhausts *every possible* one-large projective address, even with its apex residue marked. No increase of coefficient height can overcome the remainder. This is a classification of residue addresses, not elimination of actual weighted reciprocal tails.

## 1. General geometric outsider tariff

Let a be a length-six nonzero projective residue direction (allowing individual zeros) modulo7, up to coordinate permutation and common nonzero scalar. The 159 directions are as in [transfer 2271](https://github.com/eliottcassidy2000/each-problem/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21). Fix B≥6, and define c_r(B) to be the number of integers 1≤v≤B congruent to r mod7. For each λ∈F7*, let n_r(λa) be its multiplicity of residue r. The exact minimum number of distinct physical speeds exceeding B needed to realize the direction is
    D_B(a)=min_{λ∈F7*} Σ_{r=0}^6 (n_r(λa)−c_r(B))_+.
Necessity follows by literal residue capacity. Sufficiency chooses as many distinct small representatives of every residue as possible, then arbitrarily many distinct large lifts of the missing representatives. Any number of large representatives j between D_B and6 is also achievable by promoting small representatives to larger congruent values.

There is an exact second register. The minimum number of necessary zero-residue outsiders is z_0=(n_0−c_0(B))_+, which is invariant under all λ. Put D_n=D_B−z_0. If precisely j outsiders are to occur and z of them must be divisible by7, feasibility is exactly
   max{z_0, j−(6−n_0)} ≤ z ≤ min{n_0, j−D_n}.
This is the pair of independent capacity inequalities, with an optimal nonzero scaling for the second. For every feasible pair we can further insist that all outsiders be coprime to30 (solve their residues modulo7 and unit residue modulo30 by CRT); the zero-residue outsiders then have tracked prime mask {7}, the others empty. All such realized six-tuples have a nonzero relation with every coefficient nonzero at some finite height, for example coefficients v_6 on the first five and minus their sum on the last. No bound on height follows for arbitrary j; the sharp height-two saturation below is separate.

For B=13 the capacities are (1,2,2,2,2,2,2), so the formula is independent of scaling and splits directly into zero overflow plus repeated nonzero overflow. The whole geometric census, including coimage-null classes, is:

|B|D=0|D=1|D=2|D=3|D=4|
|--:|--:|--:|--:|--:|--:|
|13|47|61|37|12|2|
|15|113|34|10|2|0|
|16|114|33|10|2|0|

The all-zero direction is excluded exactly as in S14; if desired, its tariff is 6−min(6,c_0(B)), separately. The table is simply the capacity formula evaluated on all159 sorted projective multisets.

## 2. The height-two one-large bank already saturates the geometric universe

Mark the apex residue m in addition to the multiset a. A marked address is canon(a,m)=lexicographic minimum of (sorted λa, λm) as λ ranges through F7*. Enumerate all five distinct small speeds in [1,B] and all seven possible apex residue labels. This yields the complete geometric marked universe, without any relation restriction. To enumerate the actual height≤2 wall bank independently, let S be the set of all sums of the five small speeds with coefficients in {−2,−1,1,2}. Each positive s∈S gives candidate M=s or M=s/2 if integral; retain M>B. This is exactly the signed nonzero coefficient relation from the archive, by changing the simultaneous coefficient sign if needed. Deduplicate M per core and project to the marked address.

Every possible marked address has a height≤2 representative with the SMALLEST tracked apex mask compatible with its mark: empty if the mark is nonzero, {7} if zero. (Tracked primes are 2,3,5,7.)

|B|geometric unmarked addresses|actual unique wall supports|geometric and realized marked addresses|nonzero mark, empty-mask realized|zero mark, {7}-mask realized|
|--:|--:|--:|--:|--:|--:|
|13|108|68124|253|216|37|
|15|147|177648|459|392|67|
|16|147|272007|459|392|67|

For the unmarked addresses, the sets with some nonzero/zero apex mark have sizes 92/37 for B13 and 137/67 for B15 and16 (overlap permitted). Thus exactly 16 B13 classes and10 B15/16 classes FORCE an apex divisible by7, irrespective of coefficient height. No 2,3,5 divisibility can provide a new geometric address at ANY height. This both explains and sharpens S19's numerical mod30-inert observation, including coimage-null addresses and the marked coordinates. Here it is a finite complete exact result for these three B, not a claim of height-two saturation for all B.

Replay pseudocode, with the canonical function above:
    for C in five_subsets([1..B]):
        for r=0..6: geometric.add(canon(C+[r],r))
        S={0}
        for v in C: S={s+c*v for s in S for c in [-2,-1,1,2]}
        M={s: s in S,s>B} union {s/2: s in S,s even,s/2>B}
        for m in M:
            k=canon(C+[m],m); actual.add(k)
            if gcd(m,30)==1:
                (zero_mask if m%7==0 else empty_mask).add(k)
    assert actual==geometric
    assert empty_mask=={k in geometric: k.mark != 0}
    assert zero_mask=={k in geometric: k.mark == 0}
This runs using a finite set of small integers, no floating comparison.

## 3. Exact nonnull tail partition by necessary number of outsiders

Use the integer projection of transfer2271: h=d−6, T ranges through the nonempty subsets of {1,...,6} (sector0 is anchored and excluded), Δ_T(j)=1_T(j)−1_T(j−1) cyclically, and
    b_z(a)=sum_{T:7−|T|=z} (−1)^|T| sum_{l=0}^6 product_i Δ_T(−l a_i),
    P_a(h)=sum_z b_z(a) z^h.
Actual signed coimage has common factor −7^(5−h)/(2π)^6. All absolute masses in the following count use the integer numerator |P_a(h)|, so no floating-point threshold is involved.

|B,h|D=0 nonnull (mass)|D=1 nonnull (mass)|D=2 nonnull (mass)|D=3 nonnull (mass)|
|---|---|---|---|---|
|13,3|41 (7872)|44 (3536)|27 (2016)|4 (120)|
|15,2|68 (2156)|11 (144)|0|0|
|16,1|46 (404)|0|0|0|

So S19's 31 missed nonnull k10 classes (15.770821% of |S| mass) are EXACTLY those requiring at least two outsiders, not failures of the chosen small coefficient-height cap. The 27 two-outsider classes split by minimum zero-outsiders 0,1,2 as 17,4,6; their integer masses are 1896,48,72. The four three-outsider classes split as one with at least one zero-outsider (mass48) and three with three zero-outsiders (mass72). In one-large addresses, exactly 12 nonnull B13 classes force the divisible-by7 apex, with integer mass1640; allowing nonzero/zero mark gives 73/85 nonnull classes and masses9768/11408 out of13544. The old S19 percentages are thereby exact ratios. For B15/16 all nonnull classes admit a nonzero apex, matching the original empty-mask census. This class-level geometry does not imply an analytic tail contribution vanishes: a residue direction may still occur in arbitrarily tall physical supports, and exact weighted reciprocal terms can survive even in a linear coimage-null class.

## 4. All-dimension repeated-root character split reverses at ambient d=17

For the normalized four-plus-two direction (1,1,1,1,a,a), a∈{2,...,6}, evaluating the exact integer projector gives only two coefficient vectors (ordered z=1,...,6):
    R=(1,−9,36,−52,27,−3) for quadratic residues a=2,4,
    N=(1,−11,38,−50,25,−3) for nonresidues a=3,5,6.
The source's d=9 comparison corresponds to h=3: P_R=300, P_N=216. In fact
    P_R−P_N=2(5^h−4^h−3^h+2^h)>0 for every integer h≥2
by increasing differences of x^h. Both vanish at h=0,1. Direct integer evaluation gives P_R,P_N both positive for h=2..10. At h=11, they are 18223260 and −70694184, respectively. At h=12 both are negative. For every h≥13 both remain negative since
    3·6^h >27·5^h+38·3^h+1
holds at h=13 with margin6162513398 and persists by decreasing base ratios. Hence the exact magnitude ranking is |R|>|N| for h=2..10, but |N|>|R| for every h≥11, including the single mixed-sign rung. The physical common factor cannot alter this ranking. The quadratic-character split remains exact while its apparent preference reverses at d=17.

The mixed four-plus-one-plus-one packet has an even simpler ADDITIVE classifier missed by the proposed quadratic signature. Normalize the repeated label to1 and let 2≤a<b≤6. Its whole integer coefficient vector depends only on a+b modulo7:
    A=(1,−5,6,−2,1,−1) if a+b not in {1,2} mod7,
    B=(1,−3,4,−4,3,−1) if a+b=1 mod7,
    C=(1,−5,10,−10,5,−1) if a+b=2 mod7.
This is the entire ten-pair table via the ordinary integer projector. Pairs (2,6) and (4,5) have identical proposed character signatures (χ(a),χ(b),χ(ab),χ((a−1)(b−1)))=(1,−1,−1,−1), yet B versus C. At h=3 their P are −12 versus0; even the unweighted coimage is not read by that signature. Here the additive equality a+b=2 means the repeated value1 is their midpoint.

If exactly one singleton is zero, the same integer bank gives C for (0,2) and B for (0,3),(0,4),(0,5),(0,6); the nonzero additive sum rule must not be extended to that seam. The independent audit confirms the geometric deficits, the marked capacity counts by deletion of the apex, every repeated-vector formula and eventual sign comparison.

This new classifier is all-dimensional. Writing f(x)=x^h and Δ its forward difference,
    P_A−P_B=−2(5^h−4^h−3^h+2^h),
    P_B−P_C=−2 Δ^3 f(2),
    P_C=−Δ^5 f(1).
For nonnegative integer h finite differences are nonnegative, and strictly positive once h reaches their order (for positive starting points). Thus P_A≤P_B≤P_C≤0 at every h, with first strict inequality beginning h=2 and second h=3; C first becomes nonzero at h=5. This gives an exact additive three-rail ranking, not a numerical character heuristic.

Archive connections: [integer projector and all-dimension atlas](https://github.com/eliottcassidy2000/each-problem/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21), [physical weighted nonnull despite residue null](https://github.com/eliottcassidy2000/each-problem/commit/82ddf19bbb780e46dc80acc5ac1e7210a3dcadd9), [CRT pair and triple center hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/6a5c03111e3426a5077aa5b72af5129e89f10942). The real next problem is a uniform bound on genuinely multi-large physical support-six sums, with their correct outsider budget and marked residual coordinates, not another one-large height census. No unrestricted LRC or uniform reciprocal-tail estimate follows.
