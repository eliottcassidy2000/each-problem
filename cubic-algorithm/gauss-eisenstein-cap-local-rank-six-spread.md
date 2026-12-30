# Exact quadratic-field cap witness for the conic pairing obstruction

Independent check complementing [the no-Fano-line tie theorem](https://github.com/eliottcassidy2000/each-problem/commit/cf2d7c4da8e769393f2e5c357946573f59f57b52), [Weil's stereographic cube](https://github.com/eliottcassidy2000/each-problem/commit/a6640e072a64f925eeaa7a883193b3cd251d61de), and [Nemenyi's exact Eisenstein cap](https://github.com/eliottcassidy2000/each-problem/commit/0633c385b54d327cdabf968d5d4154558a1f9564). The local bound of at most four tied directions is sharp.

Let s²=−3. Label the eight distinct P¹ parameters in binary index order by

 (∞,0,1,(1−s)/4, (−1−s)/2,−1/2,(1+s)/4,(−1+s)/2).

Use homogeneous coordinates (1,0),(0,1),(1,1),(1−s,4),(−1−s,2),(−1,2),(1+s,4),(−1+s,2). For pair p=(a,b),q=(c,d), chord quadratic coefficients are (bd,−ad−bc,ac). For two triples r,u define pairing 2r0 u2+2r2 u0−r1 u1. For each direction g, sort four pairs by their smaller binary endpoint; write their chord quadratics as A,B,C,D. Direct integral multiplication in Z[s] gives the three products (AB)(CD), (AC)(BD), (AD)(BC):

g=1,2,4,7: all three = 192−240s.
g=3,5,6: first two = −96−96s, third = 288−288s.

Thus the tied set is precisely the independent cap {1,2,4,7}, and its complement a Fano line. The model is genuinely characteristic zero, not just congruences in F13/F19 used to discover it. This refutes any proposed strengthening from local Gram equations alone to fewer than four tied directions; possible additional global cubic contact constraints remain separate.

For actual contact cut tariffs, the three compared at direction g correspond to g⊥ in the dual cut Fano plane. Hence if exactly one cut is noncone, the three non-tied pair banks are its annihilating line and the remaining four are a cap, as realized here at the level of equalities. In a transitive 15-node parent, if each of 15 contact H has exactly one rank-six determinant chart through it then counting incidences gives five rank-six charts whose three-label lines partition the 15 labels: a line spread. Those five chart labels form a transitive Galois orbit of length five. No claim that a parent realizing this spread exists, or that any rank-six chart has a rational point.

The quadratic coefficient field here is the small Eisenstein field, equivalent to the peer's cube via projective markings, rather than a new unrelated counterexample.
