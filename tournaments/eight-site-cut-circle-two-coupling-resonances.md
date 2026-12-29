# Two marked couplings on eight sites: cut versus cyclic resonances

Let weights a,b>0 be assigned to undirected distance-1 and distance-3 interactions respectively. On eight cyclic sites each is an 8-cycle, and the union is K4,4: all odd differences are exactly ±1,±3. Multiplication by 3 modulo 8 exchanges these two Hamilton cycles. The circle adjacency is a A1+b A3. Fourier characters give eigenvalues 2a cos(pi k/4)+2b cos(3pi k/4), k=0,...,7. Thus the spectrum is ±2(a+b), ±sqrt(2)(a-b) each with multiplicity two, and two zeros. Rank is six except at a=b, where it is two.

Now cut the circle, retaining only ordinary distances 1 or 3 (no wrap). With rows indexed 0,2,4,6 and columns 1,3,5,7, the off-diagonal bipartite block is
```
B = [[a,b,0,0],
     [a,a,b,0],
     [b,a,a,b],
     [0,b,a,a]].
```
Its determinant is a*(2b-a)*(b²+ab-a²), by direct expansion. Consequently the full symmetric adjacency now has rank eight except at **b/a=1/2 or (sqrt(5)-1)/2**, where rank is six. At either root the minor of rows 0,1,2 and columns 0,1,3 has determinant ab(a-b)≠0, proving exact rank. In particular equal weights, singular on the circle, give full rank after cutting.

This is a mathematically exact connection between the eight-site step-three cut and both the half-scale and Fibonacci reciprocal. In the golden case the condition x²+x=1 is exactly the same polynomial as the Zeckendorf unit, but no equivalence of arithmetic ideals, Collatz dynamics, or psychological phenomena is claimed. For the circle the two couplings exchange by an involution; for the cut they have different boundaries and different resonances. Compare [curried golden seed phase normalization](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/curried_golden_euler_and_zeckendorf_20261209/README.md): there the boundary cut controls the representative of a golden-unit rotation; here a cut changes the literal interaction rank. The previous [minimal cut clock completions](https://github.com/eliottcassidy2000/each-problem/commit/fd72cea4e6d65df137480ab02435fca70953250b) count directional wrap choices; this note uses a distinct symmetric weighted operator.
