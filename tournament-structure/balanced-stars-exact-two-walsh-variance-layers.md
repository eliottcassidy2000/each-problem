# Exact first two conditional Walsh variances for balanced stars

For m≥4 even exterior sites, fix the incident stars of a marked arc i→j and assume each endpoint beats exactly m/2 exterior vertices. Let A_x=1[i→x], B_x=1[j→x], d_x=B_x−A_x, and D=Σd_x², the number of exterior sites where the stars disagree. Normalize H(before)−H(after) by m! 2^(2−m). For independent fair exterior arcs the Walsh degree-one and degree-two variances are exactly

- V₁ = 4D(m−D)/(m²(m−1)²);
- V₂ = D(m−2)(3m−8)/(m²(m−1)²).

In particular V₁ vanishes for opposite stars, although V₂ is then positive. If D is a fixed positive proportion of m, V₂ is of order 1/m and V₁ is at most order 1/m². These are individual degree variances, not an assertion that higher degrees are negligible.

## Derivation

Use the consecutive-pair contraction from the [conditional-mean proof](https://github.com/eliottcassidy2000/each-problem/commit/928a32896bf2b1f09b67735658da46ac1fd6ada2). On an exterior ordering, each interior insertion gap (x,y) has weight K(x,y)=(1−A_x)B_y−(1−B_x)A_y. Under the common factor 2^(2−m), end gaps have weights d_y/2 or d_x/2, because they retain one more exterior edge. For a chosen Walsh monomial a gap cannot split a selected edge. Each exterior orientation sign multiplies only if the designated edge is present and uncut.

For an exterior arc referenced s→t, reverse its job. End gaps cancel. For each other singleton x, the two assignments to the interior seam give
2(B_t−B_s)A_x−2(A_t−A_s)B_x−(d_t−d_s)
after summing the two orientations of the job. The summed coefficient, divided by m(m−1), is zero on equal types and opposite corners of the 00/01/10/11 square. It is +2 or −2 divided by m(m−1) on adjacent corners: insert ΣA=ΣB=m/2 into the sum over x≠s,t. There are D(m−D) such pairs, since discordant types 01,10 are adjacent to precisely the concordant types 00,11.

For a two-edge wedge with reference a→b→c, its two job orientations have the same Walsh sign. The total over insertion seams depends only on the job endpoint sums, since K(x,y)+K(y,x)=d_x+d_y. The coefficient is (2Σ_(x outside {a,b,c})d_x+d_a+d_c)/(m(m−1))=−(d_a+2d_b+d_c)/(m(m−1)). Two disjoint edges have zero coefficient: reversing either odd job cancels unless both touch the gap, and the paired seam assignments reduce to the mixed difference of d_x+d_y. Walsh orthogonality gives V₁ immediately. For V₂, fix b and put N=m−1. Then
Σ_(a<c, a,c≠b)(d_a+d_c)²=(N−2)(D−d_b²)+d_b²,
Σ_(a<c, a,c≠b)(d_a+d_c)=−(N−1)d_b.
Inserting the remaining 4d_b² per pair and summing over b gives D(m−2)(3m−8).

Independent permutation-gap replay covered every balanced ordered pair of stars at m=4 and 6 (36+400 cases). It adds twice K at interior gaps and d at end gaps, multiplies by the uncut exterior signs, and compares integer sums of squares after multiplying the two denominators.
