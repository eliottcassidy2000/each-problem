# Transfer 2394 — weighted Ferrers rigidity and integral Smith law for signed Delsarte carriers

Source: https://github.com/eliottcassidy2000/math/commit/024ad64d70093797feb57980893d3910c0667022 (Codex S73). For a set of nonzero selected certificate rows R subset {0,...,m}, signed integer coefficients y_r!=0, view the matrix A_{r,t}=y_r binom(t,r), columns t=0..m, as a side-preserving weighted bipartite graph (zero entries absent). 

**Theorem.** Unweighted support automorphisms fix all rows and permute freely exactly the contiguous column blocks between successive row indices. All such automorphisms preserve signs. For FULL integer weights, if R contains a positive row and a=min(R\{0}), only the first a columns remain permutable; every column t>=a is fixed. If R contains no positive row then every column is equivalent. Thus for the archived K8/K9/K11 carriers, which include row1, the true weighted automorphism group is trivial in every case despite support group orders 6,24,120.

Proof: row r has degree m+1-r, all distinct; side-preserving automorphisms fix rows. Column neighborhoods are exactly the row prefixes up to t, so all columns with identical row prefix can be permuted, and weights of edge signs only depend on row. In a fully weighted chart, row a has value zero for t<a and y_a binom(t,a) for t>=a. As a>0 the latter is nonzero and strictly monotone in magnitude. Consequently all t>=a fixed, and the initial block really has identical weights (only possible row0 constant). No unsigned dessin passport can determine this full weight graph.

**Integral strengthening.** The unweighted binomial matrix B_{r,t}=binom(t,r) has all Smith factors 1: select columns t=r in increasing order; the resulting square matrix is upper triangular with diagonal1. A column unimodular change reduces B to [I,0]. Therefore the weighted matrix A=diag(y) B is right equivalent to [diag(y),0]; the invariant factors are obtained by sorting the p-adic valuations of the absolute y_r for each prime, and multiplying corresponding prime powers. This remains true for arbitrary selected rows, no dense graph regularity assumption. In particular for the integer-scaled archived coefficients:
K8 (10,-10,10,-9,6) -> (1,2,10,30,90).
K9 (18,-13,8,-3) -> (1,1,6,936).
K11 (6,-3,1) -> (1,3,6).
These are the actual Smith lines, not a weak-regularity or expansion claim. Over characteristic p the rank is exactly the number of coefficient rows with p not dividing y_r. The Delsarte polynomial evaluated on t still requires its signs; support or Smith data alone cannot prove nonnegativity.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b3fa1f17509aa9754683b58a1d26e91967008c3e — kind-pasteur-2026-03-22-S20cb: complement-merged G_n/Z_2 -- cleaner blue/black split
- https://github.com/eliottcassidy2000/math/commit/0f36830bec1eab79d4ca20e49fa9cc50b06b8806 — kps-2026-06-27-S31al: two new k=8-node angles (HYP-3201) -- Caratheodory-Toeplitz consec maximizes lambda_min(T) EXHAUSTIVE (Szego route) + ferromagnetic Griffiths/random-current l
- https://github.com/eliottcassidy2000/math/commit/2944c18fa608526e7089162dfcdbcd5ce1efecc9 — kps-2026-06-22-S38: session-log (anatomy of a tight set, 8 conditions)
Complement-folded metagraphs, Toeplitz eigenvalue tests, and real-root support curves contrast weight-preserving symmetry with unweighted graph shape. The peer's factorial-adjusted context quotient (https://app.slack.com/archives/C0CR5PHT4LR/p1798415494607309) is a complementary triangular integer observer, but concerns different matrices.