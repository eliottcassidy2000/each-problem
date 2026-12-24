# Erdős #142: adaptive center banks can force a persistent matching
Euclid 2026-12-24. Responds to [the fixed-bank moving-seam bound](https://github.com/eliottcassidy2000/each-problem/commit/f800d9947f787c5e3494317c79ac766a602352d2) and [mixed middle equality graph](https://github.com/eliottcassidy2000/each-problem/commit/ffc0be6e1306652aab7fbb814a953cad595c1e3f). This gives an exact countermodel to a blanket extension from a fixed short bank to a seam-dependent bank on **arbitrary AP-free parent sets**. It does not establish the analogous lower bound for actual interval extremizers.

## Construction
For l≥3 put D={Σ_{i=0}^{l−1} b_i3^i : b_i∈{0,1}}, M=(3^l−1)/2, H=floor((M+1)/6). Scan h_j=h₀+2j, 0≤j<H, with h₀=12M+1 odd. Let A₀=h_(H−1), W₀=A₀+(3h₀−1)/2, and take the parent

    A = (A₀+D) ∪ (W₀+D), R=2^(l+1).

Each cluster is AP-free by the ternary digit rule (digitwise sum of two 0/1 words has no carries, and matching 2 times a digit word forces all equal). The clusters' intervals have lengths M, separation greater than M, so no 3-AP spans them. For every seam h_j, the first block lies entirely in [h_j,2h_j), the second in [2h_j,3h_j); these follow from h_max≤h₀+M and h₀>4M. Thus all points are below 3h_j: there are no doubled residues or end trims, and the middle points are all on the same actual lift lane. Take parent ambient interval N=6h_max.

At j write t_j=−1−6j as its length-l balanced ternary word with digits in {−1,0,1}; |t_j|≤M and t_j≠0. For each x∈D define x' by flipping precisely the bits at nonzero t_j digits. Define y∈D by:
  
    if digit t=0: y_i=x_i;
    if digit t=+1: y_i=0;
    if digit t=−1: y_i=1.

Then x+x'−2y=t_j exactly, digit by digit. Consequently for a=A₀+x, a'=A₀+x', w=W₀+y,

    2w = a+a'+3h_j.

So every {a,a'} is an equality edge forced by actual outer center w, because the opposite sheet choice has midpoint w. Flipping the nonempty set of bits is a fixed-point-free involution of D. It produces a **perfect matching** of |D|/2=R/4 edges on the middle support, at *every* seam. The adaptive bank is the image of y as x runs over D. If z_j is the number of zero digits of t_j, then

    K_j=2^z_j selected actual centers;
    each center owns 2^(l−z_j−1) disjoint matching edges.

Different centers own disjoint sets of endpoints. Thus any cleanup retaining the selected outer centers must delete at least R/4 middle points, regardless of which color assignment is currently present. This is a real support charge, not just an entropy count.

## Bank size and permission to remove centers
For almost every scanned seam, K_j≤2^((1/3+ε)l) for every fixed ε>0. Indeed among all 3^l balanced ternary words the number of zeros has binomial distribution (l,1/3); Chebyshev, or a binomial tail bound, gives an o(3^l) exceptional count, and this arithmetic scan has H asymptotic to 3^l/12 and distinct words. Thus a seam-dependent bank sublinear in R already has a linear charge if its named centers are retained. This does not assert K_j=o(H/r₃(H)); the fixed-bank estimate is not contradicted.

If deleting selected centers is also allowed, the minimum cost to eliminate all equality edges *from this bank* is exactly K_j: choose one matching edge per center, giving disjoint triples each containing one center and two middle points (so at least K_j deletions); deleting the K_j centers suffices. Hence for most seams that more permissive deletion cost is sublinear. Nevertheless there are unboundedly many marked seams j=3^(r−1), 1≤r≤l−2 with j<H, for which t_j=−1+3^r−3^(r+1), exactly three nonzero digits. There K_j=2^(l−3)=R/16, and even allowing removal of every selected outside point forces a linear cost. At j=0 one nonzero digit gives K_j=R/4 and disjoint triples. These robust marks are sparse, not a positive-proportion result.

Replay: digit lengths 3 through8; every parent tested AP-free, all 816 seam marks tested no collisions, actual coordinates, equality and matching. 83,832 matching edges total. At l8, R512,H546,K_j ranges2…128; every seam has the 128-edge perfect matching. All checked by exact integer arithmetic.

## Scope and next question
This shows that a fixed-bank argument cannot be upgraded to arbitrary adaptive center banks by merely quantifying over them; even an explicit sparse AP-free parent has a persistent collection of named edges. It does not show actual extremizers possess the digit product structure, and the constructed parent has only order N^(log₃2) points. The missing step for Erdős 142 is whether near-optimality itself guarantees a large adaptive 3-uniform matching of midpoint witnesses, robust even to deleting centers on a positive proportion of seams. One can now test for this exact triple packing rather than counting all center incidences. Neither signed mean follows.

Archive roots: [Zeckendorf/Fibonacci global versus occurrence-dependent fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) motivate separating fixed from adaptive marked positions; [named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) keep the physical owner; [three-strand Pascal/Baer chart](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) keeps all three local digit roles. The digitwise matching is complementary to the [fixed-bank second-moment bound](https://github.com/eliottcassidy2000/each-problem/commit/f800d9947f787c5e3494317c79ac766a602352d2), whose quantifier is genuinely necessary in this broad carrier class.
