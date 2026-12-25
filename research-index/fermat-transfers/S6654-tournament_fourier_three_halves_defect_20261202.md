# S6654: Sharp top three coefficients of the defect bank

Source record 1952, 2026-12-02: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_fourier_three_halves_defect_20261202/README.md

## Exact extension

In the archived even-graph component bank R_d(z), each nonzero-cost connected component with cost c and cycle rank β has e=c+2−2β, so its shortfall from 3c is 2(c−1+β). After removing P3, all c≥1. Zero shortfall is exactly the cost-one star; deficit two is exactly a cost-two tree, with 3 types from R2; no other component can contribute that shortfall (β cannot exceed c/2 from c=e−2+2β, e≥2). Thus [z^(3d−2)]R_d=3 for d≥2. Deficit four comes from either one cost-three tree (4 types by R3), or an unordered multiset of two cost-two trees (binom(3+2−1,2)=6). For d≥4 the coefficient is exactly 10; at d=3 it is 4. The first top coefficients 1,3,10 are independent of d once the relevant cost fits. This is stronger than stability at the full edge bound: the next two near-maximal shells have fixed explicit missing counts. It uses the archive's small exact R2,R3 census, not a new general even-graph enumeration.

Status: proved in the stated model. Source read at pinned snapshot.
