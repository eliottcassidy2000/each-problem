# S6650: Exact information cost of the divisor fold

Source record 1948, 2026-12-02: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_divisor_cubical_curvature_20261202/README.md

## Exact extension

Hold the two spectator bits x,y, and retain divisor label (u+v,b,c). The archive's difference Δ=(u−v)(b−c)(4+2xy) shows that only the labels pq,pr have count ambiguity. For a uniform six-bit cube, their total probability is (1/2)(1/2)=1/4. Given the retained label and x,y, each affected fiber has two equally likely different H values, all other fibers have a constant H. Consequently conditional Shannon entropy H_bits(H | label,x,y)=1/4 exactly. The optimal squared-error scalar prediction is the conditional mean, with conditional variance Δ²/4 at the two defect labels. Average squared loss = (1/4)·(3·16+36)/16=21/16. This is the loss of a scalar observer, not a tournament height construction. For zero-error reconstruction it suffices to ask for u only on the defect labels, one expected extra bit per four uniform inputs; any deterministic binary query strategy needs at least that average, since each ambiguous fiber has two outputs. Curvature locates the query, and the count difference calibrates the squared loss. No implication to larger folds.

Status: proved in the stated model. Source read at pinned snapshot.
