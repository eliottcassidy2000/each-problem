# Rotation 351 — all-mark cycle-clique deletion identity and exact signed dependence distinction

Source: [Opus March 7 S36](https://github.com/eliottcassidy2000/math/commit/73fa09fb1ec603230163d6b511be2f53e6f684e1). Its Claim A is the one-vertex deletion identity because all cycles hitting a vertex form a clique. The higher marked analogue requires a partition of the marks by the actual disjoint cycles that cover them, not a separate inclusion-exclusion for each clique.

Let I_T(x) be the disjoint odd-cycle packing polynomial. For a named vertex set U define
Delta_U I_T = sum_{V subset U} (-1)^|V| I_(T−V)(x).
Every fixed packing R contributes x^|R| times the signed subset sum over deletion sets avoiding its support. This is x^|R| exactly when U is contained in the support of R; otherwise zero. Thus
Delta_U I_T = sum_{R: U subset supp(R)} x^|R|.
This proves coefficientwise nonnegativity at every order, all tournaments, no probability or approximation.

Moreover the cycles of such a packing that meet U determine a unique set partition pi of U: one nonempty part per hitting cycle. Hence the exact disjoint-cycle expansion is
Delta_U I_T = sum_{pi partition U} x^|pi| sum_{(C_B:B in pi)} I_(T−union_B V(C_B))(x),
where the inner sum is over pairwise vertex-disjoint odd cycles with V(C_B) intersect U = B. This is a bijection, retaining the exact named overlap pattern, not just its cardinality. For U={v} recover the archived x sum over cycles through v. For U={u,v}, the formula has one same-cycle term plus a distinct two-cycle term; neither can generally be omitted.

At x=2, the OCF identity gives the corresponding all-order mixed deletion formula for H. Equivalently H(T[V]) is an absolutely monotone set function of retained vertices: every mixed finite difference has nonnegative integer value. The result generalizes the single-vertex Claim A without requiring an inductive assumption about a signed cut.

## Occupancy and log dependence are different
For x>0 choose a random packing with probability proportional to x^|R|, and let Z_v indicate coverage of v. Then Delta_U I_T/I_T=E product_(v in U) Z_v; all vertex-deletion readings determine the entire coverage-set distribution by subset inversion. They do not determine which cycle partitions covered each set. The exact mixed-cycle formula retains that refinement.

At two named vertices,
I_T I_(T−{u,v}) − I_(T−u) I_(T−v) = I_T² Cov(Z_u,Z_v).
Thus complete monotonicity of the raw deletion function does not imply log-supermodularity. Both signs already occur:
- In C3, choose any two vertices. I_T=1+x, all proper cards have I=1, so the determinant is x>0.
- In a strong four-tournament with exactly two distinct directed triangles, choose u,v each exclusive to one triangle. Those cycles intersect, and no packing covers both. I_T=1+2x, both single deletions give 1+x, double deletion gives 1; the determinant is −x²<0. An explicit such tournament has arcs 0→3,1→0,2→0,2→1,3→1,3→2, with triangles {0,1,3},{0,2,3}, hence u=1,v=2.

This gives a sharp four-vertex obstruction to universal positive log-deletion dependence, even though the Fourier covariance between *different tournament cycle statistics* proved in rotation 343 is nonnegative. They are distinct random objects: packing occupancy on one fixed graph versus a coupled uniform tournament cube. Confusing them would turn a true covariance theorem into a false deletion inequality.

Retrieval: S34 graph equality, S35c odd-cycle Fourier factorization, S348 mixed-cycle forcing. Peer Noether/Hardy joint endpoint homology obstruction also shows why separate marginal reads fail; here the complete named deletion deck recovers coverage but not the actual cycle grouping. No unconditional Chan–Pak or Stanley–Stembridge claim.
