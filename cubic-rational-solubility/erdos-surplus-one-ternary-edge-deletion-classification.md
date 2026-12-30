# Surplus one: ternary extra monomial cannot support a five-variable hard core

Take the exact cubic excess-one shell r=S-2, nonzero constant normalized positive, no individually linear active variable. Thus either C=2, delta=0 (the homogeneous coefficient-budget functional base with larger constant), or C=1, delta=1. Consider the latter. The preceding exact-cubic kernel theorem https://github.com/eliottcassidy2000/each-problem/commit/c5f662862a6e30e5a334d88d0ed922ef4f940cec gives at most e+2 residual variables, where e is the actual number of exceptional variables. If e<=2, r>=5 is already in a PR positive branch, since the only negative abundant-square branch of the general theorem was quadratic (not a genuine cubic).

It remains e=3: the single surplus unit MUST be an unselected monomial in three distinct variables, i.e. ±xyz. Indeed a selected nonunit monomial with its own square/cube mark uses at most two variables. Every selected source term is a unit pure square, cube, or x_i^2 x_j; denote the three-element surplus support B.

## Full functional chart, not just clean vertices

Any directed two-edge path a->b->c on distinct vertices yields a zero using just a=1,b=-1/coefficient of its selected predecessor (constant is 1), all others zero. The surplus ternary monomial necessarily vanishes on two active coordinates. Any cube sink or negative square sink also gives a one-coordinate witness. Thus the only remaining full graph consists of positive square sinks, stars into positive square sinks, and isolated reciprocal pairs. If no mixed component exists, p=1+sum_i x_i^2 ±xyz: set all other variables zero and use (5/2,11/2,10) on the surplus triple for the minus sign, negating one coordinate for the plus sign. The direct equality is 1+25/4+121/4+100=275/2=(5/2)(11/2)10. Height 11.

If a mixed component exists and r>=5, choose a vertex j in B whose deletion, followed by dropping the vertices whose only nonzero term disappeared, leaves at least three active vertices including some mixed component. Then set x_j=0, which deletes the extra ternary term. The surviving graph is a signed functional boundary chart with constant 1 and at least three vertices, not the pure positive-square exception. The complete reviewed theorem https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079 gives a rational zero of height <=3 on that chart. Extend by zeros.

## Why that deletion always exists at r>=5

- If B contains an isolated pure square, delete it; a mixed component survives, with r-1>=4 vertices.
- If B contains a star leaf, delete it. Unless it was the sole leaf of the only mixed component, some mixed component survives and only the leaf is lost. In the exceptional case that unique mixed component is a two-vertex star, B (three distinct sites) must contain an isolated square, so use the previous case.
- If B contains a reciprocal vertex, deleting it also loses its partner. At least r-2>=3 vertices remain. If this was the only mixed component, B must contain an isolated square, again handled.
- Otherwise all three vertices of B are star sinks, in three distinct nontrivial components. Delete the sink of a smallest one and thereby its leaves. At least four vertices in the two other nontrivial stars survive, supplying the required mixed chart.

All assertions are literal on the selected functional chart, because the no-length-two-path test excludes any further arcs through source leaves. The deletion loses no extra nonlinear term because the single surplus term was already killed.

## Consequence

For the exact cubic C=1, delta=1 shell, every r>=5 instance has a PR positive witness: e<=2 follows from the prior compiler, and e=3 from this deletion argument with height <=11. In the e=3 branch the strict inverse-exponent Laver +5 comparison follows from q_exp(4)=9 and monotone one-step exponent growth: q_exp(S+5)>=S+10>11 for S=r+2>=7 whenever the clock is defined. The lower-e shortcuts need their own polynomial-height comparison.

Thus the new arithmetic classification effort at C=1, delta=1 can restrict to r<=4, with S<=6, rather than five or more active variables. In particular the remaining r=4 case is finite (all coefficient weights unit except the one possible excess). This does not settle arbitrary constant C at fixed delta, the full S=6 bivariate bank, or the general cubic decision problem.
