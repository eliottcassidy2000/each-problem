# Vertex–triangle stock: corrected example and a necessary irregularity bound

In the [regular overshoot proof](https://github.com/eliottcassidy2000/each-problem/commit/d640524a9fafaefb57561eecab295e04ebecb940), the displayed general inequality and the conclusion are unchanged. The illustrative value at order nine in its prose is an arithmetic typo: C=30, s=10, b=36, so the squared edge-load floor is 225, or 234 using integer balancing. Therefore the order-nine Hamilton lower bounds are **451** and **469**, respectively. The order-seven bound 57 is correct.

## A necessary deficit without regularity

Let C be the number of directed triangles in an arbitrary n-tournament. A vertex v is in at most d_v^+(n−1−d_v^+) ≤ (n−1)²/4 directed triangles. Thus any given triangle conflicts with at most K=3(n−1)²/4 triangles (including itself), and the count of **ordered** disjoint pairs is at least C(C−K). Using the same Rédei–Berge packing formula, H≥1+2C+2C(C−K). If H=a(n) then either C≤K already, or C>K and a(n)>2K(C−K). Consequently for n>1,
`C < K+a(n)/(2K) = 3(n−1)²/4+O(n)`.
The degree-square identity
`sum_v (d_v^+−(n−1)/2)² = n(n²−1)/12 − 2C`
follows by counting each transitive triple from its unique source. Thus any realization of a(n) is within O(n²) of **the maximum possible degree-square deviation**, achieved by a transitive ordering. This does not imply a transitive tournament realizes a(n), nor does it determine an edit-distance rate. It is a necessary inequality that does not rely on a symmetry class.
