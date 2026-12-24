# The second extra speed has one new distinct-center Farey contact

This extends the [first-extra-speed classification](https://github.com/eliottcassidy2000/each-problem/commit/ff459ea7ee6802eb3e0cc08ad822ec6a4ed0bbfa). Let h≥6, c=h+2, and bad mean ||v x||<1/h. Two old speeds a<b≤h share a bad phase with c, not all at the same rational center, exactly in the following cases:
- coprime mediants: a+b=c and gcd(a,b)=1;
- one distinct-center exceptional label: (a,b)=(1,h);
- two old speeds share a center: (a,b)=(d,2d), d=floor(h/2), provided gcd(d,c)=1;
- c shares a center with an old speed: h even, one old speed d=c/2, and the other speed v∈{h−1,h} with gcd(d,v)=1.
Each case has two circular components related by reflection. Per component the widths are respectively 2/(hab), 2/(h²c), (2d+c−2h)/(h·2d·c), and (c+v−2h)/(hcv). No fourth speed from the bank {1,…,h,c} can occur on these noncentral components.

## Distinct centers
Order the three rational witnesses. If the middle speed is j and the outer speeds are i,k, the two positive cross determinants D₁,D₂ satisfy kD₁+iD₂ < j(i+k)/h: sum the adjacent rational gaps and compare with the sum of the outer interval radii. Hence j>h and equals c. Reflect if necessary so the old speeds are a,b in increasing center order. Then
```
b(D₁−1)+a(D₂−1)<2(a+b)/h<4.
```
This makes D₁=1 if b≥4. If b≤3, the right side is ≤10/6<2≤b, so still D₁=1. Thus the c-center numerator is coprime to c, and the two equations for the determinants show c | b+aD₂. The same inequality gives b+aD₂<2c, so b+aD₂=c. Combined with the strict excess bound this also gives a(D₂−1)<2(a+b)/h. If D₂>1 then a≤3; a=3 is impossible since 2(a+b)/h≤3, and a=2 forces D₂=2, b=h−2 and exact equality in the strict bound. At a=1, writing b=c−D₂ shows D₂−1<2(1+c−D₂)/h, leaving only D₂=2 among D₂>1. It gives b=h. These centers, after reflection and integer translation, are 0,1/c,1/h. The intersection is ((h−1)/h²,(h+1)/(hc)) of the stated width. The D₂=1 case gives the two ordinary determinant-one Farey neighbors and their mediant, and the outer overlap is inside the intermediate bad arc because the two signed errors have opposite signs.

## One pair of equal centers
Let d be their reduced denominator, B the larger speed sharing this center, and v the remaining speed. Then B≥2d. A distinct center is at least 1/(dv) away, so h<d+dv/B≤d+v/2. If both equal-centered speeds are old, v=c and d≤h/2, hence d=floor(h/2). Only the two old multiples d and 2d are possible. The allowed cross determinant is necessarily one (its strict upper bound is below two), so gcd(d,c)=1. If c is in the equal pair, B=c and d|c. The sharper inequality h<d(1+v/c)≤d(1+h/c) forces d>h/2+h/(2(h+1)). The only possibility is even h with d=c/2. Then the other equal speed is d, and v>h−2, with gcd(d,v)=1 as before. The determinant-one bands overlap exactly by the stated radius-minus-gap lengths; the smaller equal speed adds no restriction. Determinant one fixes the two signs modulo the circle. A fourth bad speed would give three old speeds, which must share a common center by the same distinct/double inequalities with all speeds ≤h. That is impossible unless the old pair shares a center, and then there are only two possible multiples of its reduced denominator among the old speeds.

## Exact check
For h=6,…,35 the labels were independently enumerated by fixing each witness numerator z of c in [0,c), and taking adjacent integer witnesses floor(az/c),ceil(az/c) and the same for b. Cross-gap bounds put any candidate within <1 of these centers in its own integer units, so the two choices suffice. Clip the three strict intervals by integer cross multiplication and reject equal-center triples. At h=14 the extra nonmediant labels are (1,14,16), (7,14,16), and (8,13,16); the additional flip in determinant is confined to (1,14,16).

Archive comparisons: [cross-determinant bound](https://github.com/eliottcassidy2000/math/commit/97cff02d7dc01d85f2d0a3446bfce543b80f6593), [upper-free witness ladder](https://github.com/eliottcassidy2000/math/commit/b130a4bedec89d12930d1971daa3a72cf3fd0ad2), and [literal interval Helly](https://github.com/eliottcassidy2000/math/commit/7ea9560567016813c2b12b3278a3fb7b2e9dcc5b). The first-port theorem is the live peer comparison. This concerns a normalized restricted bank, not unrestricted Lonely Runner.
