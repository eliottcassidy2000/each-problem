# Joint skew-set difference histogram for d and 2d

Extend [the one-direction law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a). Let G be an odd finite abelian group, n=|G|, d nonzero of order l, h=(l−1)/2, g=n/l. A skew set chooses exactly one member of each nonzero opposite pair. Put M_j=|S∩(S+jd)|.

The exact counting PGF for (M_1,M_2) is C_l(z,w) P_l(z,w)^((g−1)/2), with a **two-state** matrix T_ab=z^b w^[a=b], a,b∈{0,1}:
P_l(z,w)=tr(T(z,w)^l)−tr(T(−z,w)^l).
For h=1, C_l=2. For h≥2,
C_l=2 Σ_(e∈{0,1}^{h−1}) z^(Σe_i) w^(Σ_[i<h−1][e_i=e_(i+1)] +1−e_(h−1)).
Equivalently C_l=2(1,z)T^(h−2)(w,1)^T. The last vector is the reflected end condition, not a cyclic trace.

Proof: the noncentral cosets of <d> come in pairs under negation. On one of them choose arbitrary bits x_i; the other is forced by complement and reflection. Their combined contribution to M_1 counts equality edges e_i=[x_i=x_(i+1)], and to M_2 counts e_i=e_(i+1). Since the ring length is odd, sum e_i must be odd; every such e lifts to two x words. Extract odd parity from the trace, and the factor 2 cancels the usual half. On the central orbit x_0=0, x_(-i)=1−x_i, so x_1..x_h are free. M_1=e_1+...+e_(h−1), with the seam x_h,x_(−h) unequal. For M_2 the interior contributes successive equality of e, and the two midpoint contacts contribute x_(h−1)(1−x_h)+x_h(1−x_(h−1))=1−e_(h−1). The contacts through 0 and the pair (−1,1) contribute zero. For l=3 both M's are zero on the central orbit. Each central e has two lifts. Different orbit pairs are independent, which proves the product.

Checks: direct enumeration of every skew set and every nonzero d in cyclic n=3,5,...,19 (16,388 set/direction pairs) matched the histogram. At n=9,d=3 the only joint outcomes are (1,1):12 and (3,3):4. For a generator: (0,3):2,(1,2):2,(1,1):4,(2,2):2,(2,0):2,(2,1):2,(3,2):2. The same general orbit proof works for noncyclic groups; only the order of the named d matters. No path-homology conclusion.

Three roots: [cut/cycle coordinates](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [reflected-band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), [Jacobsthal path-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13). The joint model refines [the peer's fixed-direction law](https://github.com/eliottcassidy2000/math/commit/81a8ef9db9ce202025944107a1ac54d08437492c) by distinguishing endpoints and all local adjacent agreements.