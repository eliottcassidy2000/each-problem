# S73: signed Delsarte Ferrers carriers have trivial switching holonomy but a path independence obstruction

Source: [actual S73 signed Tanner/dessin audit](https://github.com/eliottcassidy2000/math/commit/024ad64d70093797feb57980893d3910c0667022), HYP-2748 and actual script lrc14_tanner_dessin_weak_regular_codex_s73.py. HYP-2737 was already superseded by the archived HYP-2739 exact residue closed form; our preceding S72 transfer supplies an alternate conditional-Haar convolution proof, not a claim the formula was previously open. Here we extend S73's other (signed carrier) lane.

## General switching obstruction

For nonzero binomial dual coefficients y_r, let B_{r,t}=|y_r| C(t,r), t=0,...,m, with C(t,r)=0 for t<r. Use any sign pattern epsilon_r in {+1,-1}. The corresponding signed weighted support matrix is M=diag(epsilon) B. Thus the bipartite adjacency A_epsilon=[[0,M],[M^T,0]] obeys A_epsilon=diag(epsilon,I) A_+ diag(epsilon,I). All its eigenvalues, absolute-degree signed Laplacian eigenvalues, singular values of M, and every cycle sign in the usual signed-graph sense are independent of the row signs. Each closed bipartite walk makes an even number of incidences at every check vertex, so its edge-sign product is +1. The support carries no nontrivial signed cycle holonomy.

For any active order set R, the check degrees m-r+1 are distinct, so every side-preserving support automorphism fixes every check. Atoms with the same set of lower active orders are twins, in consecutive runs separated by active orders, and arbitrary permutations within each run give all automorphisms. Therefore the size of the support automorphism group is the product of factorials of those run lengths. The degree partition is equitable. The zero mixed-sign orbit count in the source is forced by this elementary structure, not evidence of a Doyle-Holt-like intrinsic chiral sign obstruction. A dessin rotation system (defined only on the support) is likewise unchanged on changing row signs. The numerical dominance predicate, however, depends on the specified signs: switching rows is not a symmetry of a fixed dual evaluation.

## Exact sign complex of the three actual duals

Fix the positive constant coefficient y_0=scale and the *absolute values* of the other active coefficients, then vary only their signs. For a negative row subset S the evaluated polynomial is

g_S(t)=sum_r |y_r| C(t,r) - 2 sum_{r in S} |y_r| C(t,r).

Here S excludes row zero. The admissible subsets for the pointwise dominance condition g_S(t)>=scale*[t=0] are downward closed under inclusion. For these three particular archived dual magnitudes the full family is exactly the independence complex of the ordinary path on the active nonconstant rows in their order! This statement is not about the full feasible or optimal Delsarte LP: we hold magnitudes fixed and test only its stated per-atom dominance inequalities.

Source K8: magnitudes (10,10,10,9,6). Nonconstant rows 1,2,3,4. Minimal forbidden pairs and failing depth/value:
{1,2}: t=2, -20; {2,3}: t=4, -40; {3,4}: t=6, -50.
Maximal independent subsets S and entire actual g_S vector:
{1,3}: (10,0,0,1,0,0,10);
{1,4}: (10,0,0,19,60,120,190);
{2,4}: (10,20,20,19,20,20,10).
All are feasible. Every path-independent set extends to one of these, every other contains a forbidden adjacent pair. Therefore exactly eight sign choices are dominant, eight are not.

K9: magnitudes (18,13,8,3). Minimal forbidden {1,2}: t=2, -16; {2,3}: t=5,-27. Maximal independent choices {1,3}, {2} have respective vectors (18,5,0,0,2,3,0), (18,31,36,36,34,33,36). Exactly five feasible and three infeasible.

K11: magnitudes (6,3,1). The only minimal forbidden pair {1,2} fails at t=2 with -1. Maximal choices {1} and {2} have vectors (6,3,1,0,0,1,3) and (6,9,11,12,12,11,9). Thus exactly three feasible and one infeasible.

The downward-closure argument using the listed witnesses proves the result, and direct enumeration independently checked all 16+8+4=28 assignments. The counts 8,5,3 are Fibonacci because an independent subset of a path satisfies I_n=I_{n-1}+I_{n-2}, I_0=1,I_1=2. The original alternating sign choice in each source is among the dominant maximal independent subsets, but changing signs does not preserve the LP objective.

## Consequence and scope

For each of the three source magnitudes, even the complete edge-weight magnitude register plus the usual signed adjacency spectrum and the complete support dessin cannot tell whether the actual sign pattern is a valid dual. The missing register is not merely cycle orientation, because signed switching classes are identical; it is the named negative-row independent-set predicate. In these cases an adjacent-negative witness suffices to reject. This is a literal finite path/Moore degree-two structure at the level of sign compatibility, not a proof all duals have path conflicts, nor a fact about the physical LRC speed graph. A general magnitudes/rows family may require higher-order forbidden subsets.
