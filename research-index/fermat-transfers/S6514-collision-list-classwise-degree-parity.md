# Collision-list transversal design forces a classwise degree ledger

Chronological transfer S6514. [Pinned archive source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_information_transport_20261201/README.md).

In the source's k=29 XOR collision, suppose t≥2 distinct representations S_i. They are disjoint, pairwise independent, every graph vertex sees one point in all groups or two in one group or zero in all. The 841 transversal midpoints form class T; each same-group pair has one midpoint in P_i of size406, and the remaining R has size3250−841−435t. Classify any non-center v by a_i=|N(v)∩S_i| (all 1 on T, one 2 on a P class, all zero on R). Write L(v)=number of its neighbors in T, m_i(v)=number in P_i and r(v)=number in R.

Every center of S_i not adjacent to v has one and only one common neighbor with v, whereas adjacent centers have none by triangle-freeness. All centers across the groups are mutually nonadjacent; thus common neighbors must be in T or P_i. It follows pointwise that
L(v)+2m_i(v)=29−a_i,
r(v)=57−Σa_i−L(v)−Σm_i(v) =57−Σa_i/2−29t/2+(t−2)L(v)/2.
In particular all m_i agree except a deficit at the one named pair-group when v∈P_i. L is even on T and odd on any P_i or R. At the maximum possible list size t=5, R has 234 vertices and the three remote-neighbor formulas become r=(3L−36)/2, (3L−33)/2, (3L−31)/2 respectively. Nonnegativity gives L≥12 on T and ≥11 on P_i and R. These are named per-vertex incidence restrictions that the scalar t≤5 and weight841 alone do not imply. They apply to an actual hypothetical Moore code collision; no existence of a list of size5 is asserted.
