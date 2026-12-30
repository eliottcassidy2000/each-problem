# Nine Veronese sites: exact four-dimensional ambient double-cubic space

2026-12-30. Exact characteristic-zero linear algebra, building on [the coprime Gale-pencil reduction](https://github.com/eliottcassidy2000/each-problem/commit/f39b46cd5aa099e36605591360c8de425bb60b62). It answers the proposed ambient-derivative selection test, not the global cubic problem.

Let g,h be coprime ternary cubics with reduced intersection Z of length nine over an algebraic closure. Put Z on the split Veronese plane x↦xxᵀ in P(Sym² k³). Let V be the vector space of cubic forms F in the six symmetric-matrix coordinates which are singular at each of the nine marks.

## Exact theorem
V has dimension four over k. The restriction to the Veronese is surjective onto span(g²,gh,h²), with kernel the determinant line. In particular the full ambient derivative constraints cannot select a soluble pencil factor: every binary quadratic in g,h occurs.

Proof. The restriction f(x)=F(xxᵀ) is a sextic double at Z, hence f=Ag²+Bgh+Ch² by the complete-intersection squared-ideal argument in the linked source. Define the quadratic-in-y directional derivative
Q_F(x,y)=d/dt F(xxᵀ+t yyᵀ)|_(t=0).
Its six coefficients are quartics in x vanishing at Z, so uniquely Q_F(x,y)=g(x)yᵀL(x)y+h(x)yᵀM(x)y, with L,M symmetric 3×3 matrices of linear forms. We have the exact identity
∇f(x)=2(g(x)L(x)x+h(x)M(x)x).
Indeed d(xxᵀ) in direction y equals xyᵀ+yxᵀ, and the linear functional on symmetric matrices is represented by the matrix of the quadratic Q_F. Substituting f, coprimality and degree (each bracket has degree 2<3) give
L(x)x=A∇g(x)+(B/2)∇h(x),
M(x)x=(B/2)∇g(x)+C∇h(x).
The map L↦L(x)x is an isomorphism between 18-dimensional spaces. Injectivity: write coefficients T_ijk symmetric i,j; L(x)x=0 gives antisymmetry j,k. Applying these two symmetries successively around the three indices forces T_ijk=−T_ijk, hence zero. Thus the only possible derivative matrices are
L=(A/2) Hess g+(B/4) Hess h,
M=(B/4) Hess g+(C/2) Hess h,
using Hess(g)x=2∇g.

In particular, if f=0 then all six ambient derivatives vanish along the entire Veronese. A cubic singular there vanishes on each secant line (two double roots), and the secant variety is the rank≤2 symmetric determinant hypersurface over the algebraic closure. This irreducible hypersurface has degree 3, so F is a scalar multiple of det. This proves the kernel assertion.

To show surjectivity without any dimension guess, write a ternary cubic g(x)=Σ g_ijk x_i x_j x_k with a fully symmetric coefficient tensor. For a symmetric variable matrix X define
U_g(X)=Σ g_ijk g_lmn X_ij X_lm X_kn,
W_g(X)=Σ g_ijk g_lmn X_il X_jm X_kn,
P_g(X)=(3U_g(X)−W_g(X))/2.
Summations run independently over all six indices. Both U and W restrict to g². At X=xxᵀ, variation yyᵀ gives D U = 2g(x)g(x,y,y)+g(x,x,y)², D W=3g(x,x,y)². Thus D P_g=3g(x)g(x,y,y), which vanishes at g=0 for every y. Consequently P_g,P_h and P_gh=(P_(g+h)−P_g−P_h)/2 all lie in V and restrict to g²,h²,gh respectively. These three plus det form the claimed basis. All operations are rational and finite in the presented pencil.

## Concrete obstruction to a pencil-root-only decision
Take g=x³+2y³+4z³ and h=3x³+10y³+28z³. Neither has a Q_2 point: the three nonzero term valuations are distinct modulo 3, so a least valuation cannot cancel. They are smooth and their intersection is reduced of length nine. In fact the simultaneous linear equations in (x³,y³,z³) have a kernel vector with all coordinates nonzero because all the 2×2 minors of their coefficient matrix are nonzero; the cube map is étale on the projective torus in characteristic zero.

Choose F=P_gh−P_gh(I)det(X), where I is the identity matrix. This has all nine ambient singular marks, actual rational point I∈X, and nonzero Veronese restriction gh. Its two binary quadratic factor roots are exactly g and h, both locally insoluble. Thus even actual solubility of the ambient cubic plus all nine prescribed ambient derivative identities does not imply solubility of either residual pencil factor. No claim here that this example has exactly nine singular points; that stronger geometric stratum requires an independent check. It rules out deriving factor solubility solely from the linear ambient derivative equations at the nine sites.

## Next directions
The extra determinant scalar is the hidden fourth coordinate (three binary quadratic coefficients plus one transverse cubic). Its behavior away from rank-one matrices is essential: assigning that scalar can pass a rational point through an invertible matrix without changing the entire pencil. Candidate progress is to use this scalar or the rank-two secant chart to force a seed, not to infer a seed from the binary quadratic alone.

Three archive lenses: [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [three distinct binary joints](https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4ffeb4d75977). This parallels the previous [determinantal nine-node resonance](https://github.com/eliottcassidy2000/each-problem/commit/606fe703919da53668d09a2cc8e819c2310309a4), but the present determinant is symmetric and the Veronese, not Segre, is the singular carrier.
