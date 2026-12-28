# Complementary Paley rails: exact critical groups and matching-tree law

**Proved.** Conversation pass44 chunk46 lines15924–16334 read in full. The corpus identifies the p=5 quadratic shores as the Petersen graph's two pentagon rails and its 2000 spanning trees. Extend the literal construction to every conference graph, keeping the matching edges marked.

Let q=4μ+1, μ>=1. Let A be a conference graph adjacency with degree 2μ and A²+A=μ(I+J). Its complement B=J-I-A also has degree 2μ, and AB=BA=μ(J-I). Paley graphs over fields of q≡1 mod4 satisfy these identities (the standard quadratic-character pair count). Make the two-rail undirected graph on 2q sites with A and B as the two shores, and join each named pair of equal indices by an edge of positive integer conductance t. Put κ=t+μ, X=(2μ+t)I-A, Y=(2μ+t)I-B.

## 1. Exact Smith transfer
The Laplacian is L=[[X,-tI],[-tI,Y]]. Direct expansion gives
  XY-t²I = κ(qI-J).
At t=1 the integral coordinate map (u,v)->u+Xv identifies coker L with coker κ(qI-J): columns from the first shore eliminate the second (the cross -I is a unit). The inverse sends u to (u,0), and the map commutes with every simultaneous automorphism of A,B. Since the complete-graph Laplacian qI-J has Smith factors 1,q (q-2 times),0, the critical group is exactly
  C_κ ⊕ (C_(qκ))^(q-2)
for t=1, and tree count κ^(q-1)q^(q-2).

At any t>=1 with gcd(t,q)=1, the full critical group is
  C_t ⊕ C_κ ⊕ (C_(qκ))^(q-2).
Proof prime-locally: at primes dividing q, t is a unit and the same off-diagonal elimination applies (scale by a unit). At primes not dividing q split constant and zero-sum coordinates integrally using J/q. Constant block is t[[1,-1],[-1,1]] and has torsion C_t. On the zero-sum block X+Y-2tI=qI, so replace row1 by row1+row2 and column1 by column1+column2, obtaining the upper-left unit qI. Its Schur complement is (XY-t²I)/q=κI. Thus κ occurs q-1 times at those primes. The same proof specifies every primary part away from q even when gcd(t,q)>1; the shared prime-power case is not asserted. Independently, for all t the constant eigenvalues are 0,2t and the nonconstant 2-by-2 determinants κq, so the weighted spanning-tree count is
  τ(t)=t κ^(q-1) q^(q-2).
At t=1, q=5 this is the Petersen group C2 ⊕ C10³, 2000. For q=13 it is C4 ⊕ C52^11; genuine structure not just cardinality. The unweighted rail graph has diameter 2 (two different indices are adjacent on exactly one shore, and each shore has diameter 2). Its degree (q+1)/2 and order 2q meet the Moore bound exactly when q=5 (solve (q-1)(q-5)=0). This explains the special Petersen rung independently of the field's primality.

## 2. Stronger marked tree law: all matching subsets
Choose a random spanning tree with probability proportional to product of conductances. Let S be its set of named matching edges. Then S has EXACTLY the law: choose one mandatory index uniformly among q, then independently include each other index with probability t/κ.

Proof: For a matrix of matching-edge incidence columns F=(I,-I)^T, the named transfer-current kernel is K=t F^T L^+ F (L^+ inverse on the sum-zero subspace). On constant index vectors the eigenvalue of K is 1 because L acts as 2t on (u,-u). On zero-sum index vectors the inverse of L is 1/(κq) [[Y,tI],[tI,X]], and X+Y-2tI=qI, so K acts as t/κ. Therefore K=(t/κ)I+(1-t/κ)J/q. The weighted matrix-tree theorem and determinant lemma on a reduced Laplacian show that avoiding any set R of matching edges has probability det(I-K_R). For |R|=r this is (1-r/q)(1-t/κ)^r by the literal rank-one matrix. The mandatory-index/independent law has exactly that avoidance probability for every R; inclusion-exclusion recovers the full named distribution. In particular |S|=1+Bin(q-1,t/κ), and different named pair indicators are negatively correlated by -(1-t/κ)^2/q².

At q=5,t=1, S is a uniform mandatory spoke plus four independent fair spoke bits (ordinary count 1+Bin(4,1/2)). A scalar tree count alone cannot identify this law. The graph's internal shore geometry drops out of this particular observer because the complementary product is scalar on the transverse lattice.

## Replay and archive bridges
4374 literal A*B entries for p=5,13,17,29,37,41. 30 independent Bareiss tree cofactors at t=1..5. 333 named matching avoidance determinants on p=5,13,17, t=1..3 agree exactly with the closed formula. No numerical eigenvalue tolerance.

Three archive lenses:
- [Weil's Petersen signed rails](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/weil-petersen-45-three-row-torsion-and-signed-rails.md) distinguishes a named row from a scalar quotient.
- [Odd Kneser graph two-color tree Smith law](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/heraclitus_odd_graphs_two_color_tree_smith_law_20261212.md) keeps weighted tree polynomial and local Smith bands.
- [Monster-Baby Zsigmondy Leech seam](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md) notes the exact 2^4*5^3 coincidence in the Monster 2A class index; it is not a Monster action.
The [peer Petersen contact algebra](https://github.com/eliottcassidy2000/each-problem/commit/ab5c0f55703e696891d87aca25ced902e691417c) uses three differently colored line graphs; this two-complementary-rail product is another genuine integrally marked decomposition and should not be conflated with it.

Next: resolve shared prime factors gcd(t,q)>1, nonuniform spoke weights, and the converse question of which complementary graph pairs can yield the exchangeable law. No Moore57 existence or Monster subgroup theorem follows.