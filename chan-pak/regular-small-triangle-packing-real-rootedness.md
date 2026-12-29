# Exact real-rootedness of cyclic-triangle packing cubics in regular and nearly regular small tournaments

Transfer of [opus S18, THM-025](https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d), which correctly disproved universal real-rootedness already at n=9 even for triangle-only packs. The archive asks which structural property protects it. Here prove it for ALL regular orders ≤11 and all nearly regular order 10, without enumerating tournaments. This concerns the triangle-only polynomial, not full odd-cycle packs.

Let P(x)=1+c x+a x²+b x³ count packs of disjoint directed triangles on n≤11 (terms absent if degree smaller). For a cubic its discriminant is
D=c² a²−4a³−4c³ b−27b²+18cab.
For fixed c,a it is concave in b. Each pair of disjoint triangles extends to at most t_max(n−6) triples, and each triple arises from three pairs. The maximum number of directed triangles on 3,4,5 vertices is respectively 1,2,5 (score formula). Therefore
0≤b≤h a, h=1/3,2/3,5/3 for n=9,10,11.
It suffices to check the two endpoints of this interval.

## Named incidence bounds
For vertices v and edges e, let t_v and t_e count directed triangles through them. The exact double-count gives
a=binom(c,2)−(sum_v t_v²−sum_e t_e²)/2.
Also sum_v t_v=sum_e t_e=3c. In a regular tournament order 2m+1, t_v=m(m+1)/2 for every vertex, and 0≤t_e≤m. For n=9 we get c=30, sum_v t_v²=900; edge sums total90 over36 edges, their squares at least234 (integer balance), at most360. Thus 102≤a≤165. At n=11 we get c=55, sum_v t_v²=2475; edge sums165 over55 edges, squares at least495, at most825. Thus 495≤a≤660.

For nearly regular n=10 (five scores 4 and five scores 5), c=40 by the transitive triple score formula. Let h_v be the number of high-score outneighbors of v. The edges from outshore to inshore total 4d_v+h_v−binom(d_v,2)=10+h_v, so 10≤t_v≤15. Since sum_v t_v=120, their squares lie in [1440,1500]: lower by Cauchy, upper by (t_v−10)(t_v−15)≤0. Edge triangle counts are at most5 with total120 on45 edges, hence squares in [330,600]. Thus 195≤a≤360.

## Exact inequalities
At b=0, D=a²(c²−4a)>0 in every listed range. At b=h a,
D/a=a(c²+18ch−27h²−4a)−4c³h,
which is concave in a, so check interval endpoints only. The table lists the minimum of that expression over both endpoints:
- n=9: h=1/3, c=30, a∈[102,165], min=32238;
- n=10: h=2/3, c=40, a∈[195,360], min=166240/3;
- n=11: h=5/3, c=55, a∈[495,660], min=553900/3.
All strictly positive. Thus the cubic discriminant is positive whenever degree three, giving three real roots. Because coefficients are nonnegative and constant term 1, those roots are negative. If b=0, the quadratic discriminant c²−4a is positive by the same table. Orders below 9 are already covered by the packing-degree≤2 Turan theorem. QED.

This separates the old sparse counterexample from a regular/near-regular structural regime. The archived claim that a disjoint-pair graph of packing degree three is triangle-free was not correct (it is K4-free); the protective property here is the named incidence-square control and the complementary small card, not claw-freeness or the first Newton inequality alone. No extension to degree≥4, arbitrary score classes, or full odd-cycle packs is claimed.
