# Marked module-run resolvent for tournament slots and cycles

Let T=Q[M_1,...,M_d] be a tournament substitution into nonempty homogeneous modules. Marks are disjoint paths internal to the modules, with both traversals permitted and all unmarked arcs retained; for even-length marked components this counts the magnitude of the corresponding mixed coefficient by the [S162 sign-support theorem](https://github.com/eliottcassidy2000/each-problem/commit/0c3288a819ef2d4690943f779fcd3565d5b2899e). Define P_i(b) as the count of ordered b nonempty directed paths partitioning all vertices of M_i, using every specified marked adjacency.

Write A for the quotient adjacency matrix, X=diag(x_1,...,x_d), x for the column of variables, and 1 for the all-ones column. Work in Q[[x_1,...,x_d]], with coefficient extraction [x^b].

**Slot theorem.** The number of ordered r-slot path covers of T (empty slots allowed) containing all marks is
```
sum_b [x^b] (1+x^T (I−A X)^(-1) 1)^r product_i P_i(b_i).
```
Indeed split every nonempty slot into maximal same-module runs. The quotient words have edges prescribed by A; distinct adjacent labels are compulsory and already enforced by the zero diagonal. The generating series for one slot is the displayed resolvent, including empty. Assign each local ordered cover to successive appearances of its label, scanning slots in order. This is bijective, including repeated visits to the same module.

**Cycle theorem.** If d≥2, the number of directed Hamilton cycles up to rotation containing all marks is
```
sum_b [x^b] (−log det(I−A X)) product_i P_i(b_i).
```
A spanning cycle meets at least two modules. Split at its intermodule arcs; L=sum b_i run boundaries can each be distinguished. The trace of (A X)^L counts the corresponding cyclic quotient words with a named first position. Fill the runs using the ordered local covers. Each labeled physical cycle has exactly L distinguished boundaries, even when its quotient word is periodic. Division by L is therefore exact on filled cycles. The formal trace identity −log det(I−A X)=sum_(L≥1) tr((A X)^L)/L proves the formula. This is a cyclic boundary register, not an independent pair of scalar wedge counts.

The matrices have dimension d; extraction with variable quotas is not asserted FPT in d. If a marked path crosses module boundaries, its named end types are additional information and the above local covers alone do not suffice.

## Complete cyclic-wrapper formula

Take two fully marked three-vertex wedges X,Y and any spectator tournament Z, with all X→Y→Z→X. Contract each marked wedge to one vertex; external arcs are independent of the two local orientations. Its positive quartic magnitude is four times the ordered slot count of the two singleton wrapper on Z.

For r≥1, write F_r(Z) for the unmarked ordered slot-cover count, with F_0(Z)=1 if Z is empty and zero otherwise. If the two endpoints occupy different slots, place X at the end of its chosen slot and Y at the beginning of the other: r(r−1)F_r(Z). If they lie in one slot, its order either includes consecutive X,Y (arbitrary Z paths before and after), contributing rF_(r+1)(Z), or is Y, nonempty Z path, X, contributing r(F_r(Z)−F_(r−1)(Z)). These cases exhaust all possibilities. Thus the quartic coefficient with co-oriented base marks is exactly
```
4 [ r^2 F_r(Z) + r (F_(r+1)(Z)−F_(r−1)(Z)) ].
```
For transitive Z of m vertices this becomes 4[r^(m+2)+r((r+1)^m−(r−1)^m)], recovering 4r^3+8r at m=1. In the joint odd-cycle interpretation, both wedges are visited and the chosen spectator path has odd size. The mixed coefficient for a transitive macro placement instead is simply 4r^2 F_r(Z), since the two singletons are in series with Z (ordered disjoint local fills per slot). In particular the earlier [seven-site obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1824bb9031220e789c0ad02f1fef1529776dd14e) extends through arbitrary spectator tournaments.

Independent exact subset/end-point comparisons: 600 wrapper-slot checks on 0–5 spectator sites and r=1..4; 267 slot and Hamilton-cycle checks on random unequal substitutions of 2–4 modules, size 1–3, total ≤10. No mismatches. The proof itself is the run decomposition, not the sample.

Related archive: [weighted module repair and the saving bit](https://github.com/eliottcassidy2000/each-problem/commit/a9b5636ef53b6e58a25c7556ece9850f8f70693b) preserves an extremal cost by equality of a representative average. The resolvent instead preserves exact counts by maximal run words, so their states and complexity should not be conflated. No unrestricted Hamilton spectrum theorem is claimed.
