# S550: exact wedge circulation and score-defect energy

Source [THM-392/S550](https://github.com/eliottcassidy2000/math/commit/ff503826142133a352a771c2b38cab4593a3254c) proves the total backward-wedge mass =3c_3. The named edge ledger is actually a circulation, and its distance from a constant has a sharp score-dependent lower bound.

For a tournament T on n≥3 sites and E=binom(n,2) oriented arcs, define w_e=number of cyclic triangles containing arc e. Let B be the n×E signed incidence matrix (tail +1, head −1), and s=B1 the centered score vector. Each cyclic triangle contributes a unit circulation on its three arcs, so Bw=0, vertex by vertex. At a vertex, total w on the outgoing arcs and on incoming arcs both equal the cyclic triangle count incident to that vertex. In particular if w_e is a constant c>0, then d^+ c=d^- c, so T is regular. In that case for i→j the common outneighbor count is d^+(j)−w_(i,j)=(n−1)/2−c, independent of the arc. Thus positive constant wedge mass is equivalent to double regularity (and forces c=(n+1)/4). Constant zero gives precisely the transitive case.

For the quantitative result put u=||s||²/n and c=(Σ_e w_e)/E. The orthogonal projection of the all-ones edge vector onto ker B is p=1−B^T s/n because BB^T=nI−J. Its squared norm is E−u>0 for n≥3 (this also follows from the existence of a triangle cycle in the underlying complete graph, whose signed inner product with 1 is nonzero). Then <w,p>=<w,1>=cE. Cauchy–Schwarz gives
 Σ_e w_e² ≥ c² E²/(E−u),
 Σ_e(w_e−c)² ≥ c² E u/(E−u).
Equality holds iff w is a scalar multiple of this literal projected vector p. This retains the entire score gradient, not just the total 3c_3, and is stronger than the first projection bound c²u. For instance a source over a directed triple (n=4) attains equality with c=1/2,u=3,E=6, wedge weights one on the three cyclic arcs and zero on the other arcs. Every doubly regular board also attains equality with u=0. The inequality is valid regardless of orientation strength or regularity.

All 33,864 labeled tournaments at n=3,…,6 were checked by the exact cross-multiplied inequality (nE−||s||²)Σw²≥n(Σw)²; 98 nonzero-wedge equality cases occur. This is an exact edge-level dependence ledger, not a theorem that an arbitrary LRC pressure mapping satisfies these wedge/score constraints with useful quantitative clearance.
